// Install the public registry in a fresh UI SDK app, type-check and build.
// Pass --keep to leave the app in the temp folder for inspection.
import { execFile } from "node:child_process"
import {
  createReadStream,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { createServer } from "node:http"
import { tmpdir } from "node:os"
import path from "node:path"
import { promisify } from "node:util"

const exec = promisify(execFile)

/** Runs a command without blocking the registry server. */
function run(
  command: string,
  commandArgs: string[],
  cwd: string,
  env: NodeJS.ProcessEnv = process.env
) {
  return exec(command, commandArgs, { cwd, env, maxBuffer: 64 * 1024 * 1024 })
}

const root = process.cwd()
const args = new Set(process.argv.slice(2))
const PORT = 4419
const SHADCN = "shadcn@4.24.0"

type Item = { name: string; type: string }
const items = (file: string) =>
  (JSON.parse(readFileSync(path.join(root, file), "utf8")).items as Item[])
    .filter((item) => item.type !== "registry:style")
    .map((item) => item.name)

function serve(file: string, response: import("node:http").ServerResponse) {
  if (!/^[a-z0-9-]+\.json$/.test(path.basename(file)) || !existsSync(file)) {
    response.writeHead(404).end("not found")
    return
  }
  response.writeHead(200, { "Content-Type": "application/json" })
  createReadStream(file).pipe(response)
}

const server = createServer((request, response) => {
  const pathname = new URL(request.url ?? "/", "http://localhost").pathname
  if (pathname.startsWith("/r/")) {
    serve(path.join(root, "public/r", pathname.slice(3)), response)
  } else {
    response.writeHead(404).end("not found")
  }
})
await new Promise<void>((resolve) => server.listen(PORT, resolve))

const work = mkdtempSync(path.join(tmpdir(), "kiranism-install-"))
const app = path.join(work, "app")
let failed = false

async function step(name: string, run: () => Promise<unknown>) {
  const started = Date.now()
  process.stdout.write(`- ${name}... `)
  try {
    await run()
    console.log(`ok (${Math.round((Date.now() - started) / 1000)}s)`)
  } catch (error) {
    failed = true
    console.log("FAILED")
    const output = error as { stdout?: string; stderr?: string }
    console.error(output.stdout?.slice(-4000) ?? "")
    console.error(output.stderr?.slice(-4000) ?? String(error))
    throw error
  }
}

const local = {
  ...process.env,
  NEXT_PUBLIC_APP_URL: `http://localhost:${PORT}`,
}

try {
  await step("build the registry for the local URL", async () => {
    await run("bunx", ["shadcn", "build"], root, local)
    await run("bun", ["scripts/postbuild-registry.ts"], root, local)
  })

  await step("scaffold a UI SDK app", () =>
    run(
      "bunx",
      [
        SHADCN,
        "init",
        "-t",
        "next",
        "-b",
        "ui-sdk",
        "-p",
        "nova",
        "-n",
        "app",
      ].concat(["--no-monorepo", "--no-rtl", "-y"]),
      work
    )
  )

  const config = JSON.parse(
    readFileSync(path.join(app, "components.json"), "utf8")
  )
  config.registries = {
    "@kiranism": `http://localhost:${PORT}/r/{name}.json`,
  }
  writeFileSync(
    path.join(app, "components.json"),
    JSON.stringify(config, null, 2)
  )
  const names = items("public/r/registry.json").map(
    (name) => `@kiranism/${name}`
  )
  await step(`install ${names.length} free items`, () =>
    run("bunx", [SHADCN, "add", ...names, "-y", "--overwrite"], app)
  )
  await step("no imports left pointing at the registry", async () => {
    const leftover = await run(
      "grep",
      ["-rln", "@/registry/", "components", "lib", "hooks"],
      app
    ).then(
      ({ stdout }) => stdout,
      () => "" // grep exits 1 when nothing matches
    )
    if (leftover.trim()) throw new Error(`Unrewritten imports:\n${leftover}`)
  })
  await step("tsc", () => run("bunx", ["tsc", "--noEmit"], app))
  await step("next build", () => run("bun", ["run", "build"], app))
} catch {
  // Reported by `step`.
} finally {
  server.close()
  const restore = { ...process.env }
  delete restore.NEXT_PUBLIC_APP_URL
  await run("bunx", ["shadcn", "build"], root, restore).catch(() => {})
  await run("bun", ["scripts/postbuild-registry.ts"], root, restore).catch(
    () => {}
  )
  if (args.has("--keep")) console.log(`App kept in ${app}`)
  else rmSync(work, { recursive: true, force: true })
}

console.log(failed ? "Install test failed" : "Install test passed")
process.exit(failed ? 1 : 0)
