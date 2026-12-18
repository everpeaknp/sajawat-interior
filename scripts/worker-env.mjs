import { existsSync, writeFileSync } from "node:fs"

// OpenNext copies all .env files (including .env.local) into this module.
// Public values are already compiled by Next. Read secrets only from Worker bindings.
const envModule = ".open-next/cloudflare/next-env.mjs"
if (!existsSync(envModule)) throw new Error("Review the OpenNext environment module before deploying")
writeFileSync(envModule, "export const production = {}, development = {}, test = {}\n")

for (const path of [".data", ".env.local", ".wrangler"]) {
  if (existsSync(`.open-next/server-functions/default/${path}`)) {
    throw new Error(`Unexpected private path in the Worker build: ${path}`)
  }
}
