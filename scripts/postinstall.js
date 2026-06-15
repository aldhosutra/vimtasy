import { chmod } from "node:fs/promises";
import path from "node:path";

if (process.platform === "darwin") {
  const helper = path.resolve(
    "node_modules",
    "node-pty",
    "prebuilds",
    `darwin-${process.arch}`,
    "spawn-helper"
  );
  await chmod(helper, 0o755).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
}
