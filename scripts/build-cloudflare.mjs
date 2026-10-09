// Keep static metadata and runtime bindings on the same public origin.
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(resolve(root, "wrangler.json"), "utf8"));
const packageRoot = resolve(root, "node_modules/@opennextjs/cloudflare");
const adapter = JSON.parse(readFileSync(resolve(packageRoot, "package.json"), "utf8"));
const cli = resolve(packageRoot, adapter.bin["opennextjs-cloudflare"]);
const result = spawnSync(process.execPath, [cli, "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, SITE_ORIGIN: config.vars.SITE_ORIGIN },
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
