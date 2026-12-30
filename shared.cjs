const fs = require("node:fs");
const scripts = require("./scripts.json");
function source(browser = true) {
  return scripts
    .filter((x) => browser || x !== "app")
    .map((f) => fs.readFileSync("src/" + f + ".js", "utf8"))
    .join("\n;\n");
}
function core() {
  return Function(
    source(false) +
      ";return {ids,names,families,settings,model,solve,copy,rules,pythonScript,labs,finder,relations,make}",
  )();
}
function parseHTML(html) {
  const dom = new (require("jsdom").JSDOM)(html);
  return {
    document: dom.window.document,
    close: () => dom.window.close(),
    html: () => dom.serialize(),
  };
}
module.exports = { core, source, parseHTML };
