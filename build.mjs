import { build } from "esbuild";
const common = {
  bundle: true,
  format: "esm",
  target: "es2022",
  legalComments: "inline",
  jsx: "automatic",
  jsxImportSource: "preact",
  loader: { ".css": "text", ".woff2": "dataurl" },
};
for (const [file, entry] of [
  ["frontend", "app.jsx"],
  ["backend", "backend.js"],
])
  await build({
    ...common,
    entryPoints: ["src/" + entry],
    outfile: "dist/" + file + ".js",
    platform: file === "frontend" ? "browser" : "neutral",
  });
