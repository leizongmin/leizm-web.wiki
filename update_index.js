const fs = require("fs");
const path = require("path");

const lines = [];
fs.readdirSync(__dirname)
  .map(n => n.slice(0, n.length - path.extname(n).length))
  .filter(n => {
    if (n[0] === ".") return false;
    if (n === "Home") return false;
    if (n === "update_index") return false;
    return true;
  })
  .sort()
  .forEach(n => {
    lines.push(`* [${n.replace(/\-/g, " ")}](https://github.com/leizongmin/leizm-web/wiki/${n})`);
  });

const home = ["## @leizm/web wiki", "", "目录：", "", ...lines, ""].join("\n");
fs.writeFileSync(path.resolve(__dirname, "Home.md"), home);
console.log(home);
