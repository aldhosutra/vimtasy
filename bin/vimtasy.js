#!/usr/bin/env node
import { parseArgs } from "node:util";
import open from "open";
import { startServer } from "../server/index.js";

const { values } = parseArgs({
  options: {
    port: { type: "string", default: "3000" },
    "no-open": { type: "boolean", default: false },
    "allow-arrows": { type: "boolean", default: false },
    nvim: { type: "boolean", default: false },
    "unlock-all": { type: "boolean", default: false }
  }
});

const requestedPort = Number.parseInt(values.port, 10);
const { port } = await startServer(requestedPort, {
  allowArrows: values["allow-arrows"],
  useNvim: values.nvim,
  unlockAll: values["unlock-all"]
});
const url = `http://localhost:${port}`;
console.log(`Vimtasy running at ${url}`);
if (!values["no-open"]) await open(url);
