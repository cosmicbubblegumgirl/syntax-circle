const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const target = path.join(root, "mobile", "www");
const files = ["index.html", "app.js", "styles.css", "site.webmanifest"];
const folders = ["assets"];

function ensureDir(folder) {
  fs.mkdirSync(folder, { recursive: true });
}

function copyFile(source, destination) {
  ensureDir(path.dirname(destination));
  fs.copyFileSync(source, destination);
}

function copyFolder(source, destination) {
  ensureDir(destination);
  for (const item of fs.readdirSync(source, { withFileTypes: true })) {
    const from = path.join(source, item.name);
    const to = path.join(destination, item.name);
    if (item.isDirectory()) copyFolder(from, to);
    else copyFile(from, to);
  }
}

function cleanTarget() {
  if (fs.existsSync(target)) fs.rmSync(target, { recursive: true, force: true });
  ensureDir(target);
}

cleanTarget();
for (const file of files) copyFile(path.join(root, file), path.join(target, file));
for (const folder of folders) copyFolder(path.join(root, folder), path.join(target, folder));

const mobileMarker = [
  "<script>",
  "document.documentElement.classList.add('native-shell');",
  "</script>",
].join("");

const indexPath = path.join(target, "index.html");
const index = fs.readFileSync(indexPath, "utf8");
fs.writeFileSync(indexPath, index.replace("</head>", `  ${mobileMarker}\n  </head>`));

console.log(`Mobile web bundle ready: ${path.relative(root, target)}`);
