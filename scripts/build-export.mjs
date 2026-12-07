import { spawnSync } from "node:child_process";

const env = {
  ...process.env,
  OUTPUT_EXPORT: "true",
};

const build = spawnSync("npx next build", {
  stdio: "inherit",
  shell: true,
  env,
});

if (build.status !== 0) {
  process.exit(build.status || 1);
}

const csp = spawnSync("node scripts/inject-csp-hashes.mjs", {
  stdio: "inherit",
  shell: true,
  env,
});

process.exit(csp.status || 0);

