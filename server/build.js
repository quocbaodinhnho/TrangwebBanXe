// Bundle a standalone Worker for private hosting. Local dev/preview uses SQLite.
import {
  readFileSync as read,
  mkdirSync,
  writeFileSync,
  readdirSync,
  copyFileSync,
} from "node:fs";
import { build } from "esbuild";
mkdirSync("dist/server", { recursive: true });
mkdirSync("dist/.openai", { recursive: true });
const manifest = ".openai/hosting.json";
if (await import("node:fs").then((fs) => fs.existsSync(manifest)))
  copyFileSync(manifest, "dist/" + manifest);
const assets = {};
for (const file of readdirSync("dist/client", {
  recursive: true,
  withFileTypes: true,
})) {
  if (!file.isFile()) continue;
  const path = (file.parentPath + "/" + file.name).replaceAll("\\", "/");
  const type = {
    html: "text/html; charset=utf-8",
    js: "text/javascript",
    css: "text/css",
    svg: "image/svg+xml",
    webp: "image/webp",
    woff2: "font/woff2",
  }[file.name.split(".").pop()];
  assets[path.slice("dist/client".length)] = [
    type,
    read(path).toString("base64"),
  ];
}
await build({
  entryPoints: ["server/worker.js"],
  bundle: true,
  format: "esm",
  outfile: "dist/server/index.js",
  banner: { js: "const assets=" + JSON.stringify(assets) + ";" },
});
