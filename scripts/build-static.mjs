import { spawnSync } from "node:child_process";

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: true,
  env: {
    ...process.env,
    NEXT_STATIC_EXPORT: "1",
  },
});

process.exit(result.status ?? 1);
