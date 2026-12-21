import { build } from "esbuild";
import fs from "node:fs";
const read = (p) => fs.readFileSync(p, "utf8");
const names = fs
  .readdirSync("vendor")
  .sort(
    (a, b) =>
      Number(b === "Tavern-RPG-Engine") - Number(a === "Tavern-RPG-Engine"),
  );
const bundle = await build({
  stdin: {
    contents:
      `import {boot} from './src/bridge.js';boot(async()=>{` +
      names
        .map(
          (n) =>
            `try {await import('./vendor/${n}/index.js')}catch(e){console.error('${n}',e)}`,
        )
        .join("\n") +
      "})",
    resolveDir: process.cwd(),
  },
  write: false,
  bundle: true,
  define: {
    "import.meta.url": JSON.stringify("https://lumiverse.invalid/suite.js"),
  },
  format: "iife",
  logLevel: "error",
  plugins: [
    {
      name: "host",
      setup(b) {
        b.onResolve({ filter: /^(\.\.\/){3}/ }, () => ({
          path: process.cwd() + "/src/bridge.js",
        }));
      },
    },
  ],
});
import { createRequire } from "node:module";
import path from "node:path";
const req = createRequire(import.meta.url);
const fa = path.dirname(
  req.resolve("@fortawesome/fontawesome-free/package.json"),
);
const css = read(fa + "/css/all.min.css").replace(
  /url\((?:["'])?\.\.\/webfonts\/([\w-]+\.woff2)['"]?\)/g,
  (_, file) =>
    "url(data:font/woff2;base64," +
    fs.readFileSync(fa + "/webfonts/" + file).toString("base64") +
    ")",
);
const scripts = [
  read(req.resolve("jquery")),
  read(req.resolve("jquery-ui-dist/jquery-ui.js")),
  read("vendor/RPG-Game-Companion/chess.js"),
  "window.catalog=" + read("vendor/Tavern-RPG-Suite-Hub/suite.json"),
  bundle.outputFiles[0].text,
];
const html = read("src/shell.html")
  .replace("/*touch*/", () => read("src/touch.css"))
  .replace(
    "/*styles*/",
    () => css + names.map((n) => read("vendor/" + n + "/style.css")).join("\n"),
  )
  .replace("<!--scripts-->", () =>
    scripts
      .map(
        (s) =>
          "<script>" + s.replace(/<\/script/gi, "<\\/script") + "</script>",
      )
      .join("\n"),
  );
fs.writeFileSync("dist/assets/suite.txt", html);
