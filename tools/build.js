// Compiles the site's .jsx sources into the .js files the page loads, so visitors don't download Babel.
// Run after editing any .jsx file:  npm install  (once), then  npm run build
const babel = require("@babel/core"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
for (const f of ["data","parts","screen-home","screen-case","screen-contact","screen-about","app"]) {
  const src = fs.readFileSync(path.join(root, f + ".jsx"), "utf8");
  const r = babel.transformSync(src, { presets: ["@babel/preset-react"], filename: f + ".jsx", comments: false, compact: false });
  // The files share top-level names (each one destructures window.DS), so keep them re-declarable.
  const code = r.code.replace(/^(const|let) /gm, "var ");
  fs.writeFileSync(path.join(root, f + ".js"), "/* Compiled from " + f + ".jsx. Edit the .jsx and rebuild. */\n" + code);
}
console.log("built");
