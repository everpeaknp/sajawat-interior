import "server-only"
import { DatabaseSync } from "node:sqlite"
import { mkdirSync } from "node:fs"
import { dirname, resolve } from "node:path"

let connection: DatabaseSync | undefined

export function db() {
  if (connection) return connection
  const path = resolve(process.env.LEADS_DB_PATH || ".data/leads.sqlite")
  mkdirSync(dirname(path), { recursive: true, mode: 0o700 })
  const sql = new DatabaseSync(path)
  sql.exec(`
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;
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
  `)
  connection = sql
  return sql
}
