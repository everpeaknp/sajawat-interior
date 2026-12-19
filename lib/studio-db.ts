import "server-only"
import type { DatabaseSync } from "node:sqlite"
import type { D1Database } from "@cloudflare/workers-types"
import { getCloudflareContext } from "@opennextjs/cloudflare"
import { mkdirSync } from "node:fs"
import { dirname } from "node:path"

declare global {
  interface CloudflareEnv {
    DB: D1Database
  }
}

const schema = `
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP,
      name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL,
      meeting TEXT NOT NULL, project TEXT NOT NULL, location TEXT NOT NULL,
      preferred TEXT NOT NULL, message TEXT NOT NULL, fee TEXT NOT NULL,
      status TEXT DEFAULT 'New', notes TEXT DEFAULT '', followup TEXT DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS attempts (time INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL, email TEXT UNIQUE NOT NULL,
      salt TEXT NOT NULL, password_hash TEXT NOT NULL,
      created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS customer_sessions (
      digest TEXT PRIMARY KEY,
      customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
      expires INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS customer_expiry ON customer_sessions(expires);
    CREATE TABLE IF NOT EXISTS customer_attempts (identifier TEXT NOT NULL, time INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS customer_requests (
      lead_id INTEGER PRIMARY KEY REFERENCES leads(id) ON DELETE CASCADE,
      customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE
    );
    CREATE INDEX IF NOT EXISTS requests_by_customer ON customer_requests(customer_id, lead_id);
    CREATE TABLE IF NOT EXISTS customer_profiles (
      customer_id INTEGER PRIMARY KEY REFERENCES customers(id) ON DELETE CASCADE,
      phone TEXT NOT NULL, location TEXT NOT NULL, project TEXT NOT NULL, style TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS saved_designs (
      id INTEGER PRIMARY KEY,
      customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
      idea_id TEXT NOT NULL,
      UNIQUE(customer_id, idea_id)
    );
`

let connection: DatabaseSync | undefined
let schemaReady = false

function localDatabase() {
  if (connection) return connection
  // Keep the Node-only SQLite module out of the Worker bundle.
  const { DatabaseSync } = process.getBuiltinModule("node:sqlite") as typeof import("node:sqlite")
  const path = process.env.LEADS_DB_PATH || ".data/leads.sqlite"
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 })
  const sql = new DatabaseSync(path)
  sql.exec("PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;" + schema)
  connection = sql
  return sql
}

async function workerDatabase() {
  if (process.env.STUDIO_DB_DRIVER !== "d1") return null
  const { DB } = getCloudflareContext().env
  if (!DB) throw new Error("Missing Cloudflare D1 binding DB")
  // Keep bindings and pending I/O scoped to the current request.
  if (!schemaReady) {
    const statements = schema.split(";").map(s => s.trim()).filter(Boolean)
    await DB.batch(statements.map(s => DB.prepare(s)))
    schemaReady = true
  }
  return DB
}

type Value = string | number
export type Statement = [string, ...Value[]]

export async function all<T>(query: string, ...args: Value[]): Promise<T[]> {
  const db = await workerDatabase()
  if (db) return (await db.prepare(query).bind(...args).all<T>()).results
  return localDatabase().prepare(query).all(...args) as T[]
}

export async function first<T = Record<string, Value>>(query: string, ...args: Value[]) {
  return (await all<T>(query, ...args))[0]
}

// Both drivers commit the whole batch or roll it back, including account links.
export async function batch(...statements: Statement[]) {
  const db = await workerDatabase()
  if (db) {
    const results = await db.batch(statements.map(([query, ...args]) => db.prepare(query).bind(...args)))
    return results.map(({ meta }) => ({ changes: meta.changes, lastInsertRowid: meta.last_row_id }))
  }
  const sql = localDatabase()
  sql.exec("BEGIN IMMEDIATE")
  try {
    const results = statements.map(([query, ...args]) => sql.prepare(query).run(...args))
    sql.exec("COMMIT")
    return results
  } catch (error) {
    sql.exec("ROLLBACK")
    throw error
  }
}

export async function run(...statement: Statement) {
  return (await batch(statement))[0]
}
