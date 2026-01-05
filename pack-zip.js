/* eslint-disable no-console */
const fs = require("fs");
const path = require("path");
const JSZip = require("jszip");

const pluginJsonPath = path.join(__dirname, "plugin.json");
const json = JSON.parse(fs.readFileSync(pluginJsonPath, "utf8"));

const distFolder = path.join(__dirname, "dist");
const outFolder = path.join(__dirname, "build");

const zip = new JSZip();

// helpers
function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

function addFile(zipPath, filePath) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing file: ${filePath}`);
  }
  zip.file(zipPath, fs.readFileSync(filePath));
}

function addFolderRecursive(zipFolder, folderPath) {
  const entries = fs.readdirSync(folderPath, { withFileTypes: true });
  for (const e of entries) {
    const abs = path.join(folderPath, e.name);
    const rel = zipFolder ? `${zipFolder}/${e.name}` : e.name;
    if (e.isDirectory()) addFolderRecursive(rel, abs);
    else zip.file(rel, fs.readFileSync(abs));
  }
}

if (!fs.existsSync(distFolder)) {
  console.error("Error: dist folder not found (build failed).");
  process.exit(1);
}

zip.file("plugin.json", fs.readFileSync(pluginJsonPath));

let readmePath = null;
if (json.readme) {
  readmePath = path.join(__dirname, json.readme);
} else {
  const a = path.join(__dirname, "readme.md");
  const b = path.join(__dirname, "README.md");
  readmePath = fs.existsSync(a) ? a : b;
}

if (!readmePath || !fs.existsSync(readmePath)) {
  console.warn("Warning: readme file not found, skipping readme.md in zip.");
} else {
  zip.file("readme.md", fs.readFileSync(readmePath));
}

addFolderRecursive("", distFolder);

ensureDir(outFolder);
const zipName = `${json.id || "plugin"}.zip`;
const outZipPath = path.join(outFolder, zipName);

zip
  .generateAsync({ type: "nodebuffer", compression: "DEFLATE" })
  .then((content) => {
    fs.writeFileSync(outZipPath, content);
    console.log(`Built: ${outZipPath}`);
  })
  .catch((err) => {
    console.error("Error generating zip:", err);
    process.exit(1);
  });


// const path = require('path');
// const fs = require('fs');
// const jszip = require('jszip');
/**
const iconFile = path.join(__dirname, 'icon.png');
const pluginJSON = path.join(__dirname, 'plugin.json');
const distFolder = path.join(__dirname, 'dist');
const json = JSON.parse(fs.readFileSync(pluginJSON, 'utf8'));
let readmeDotMd = null;
let changelogDotMd; // Initialize as undefined

if (json.readme) {
  readmeDotMd = path.join(__dirname, json.readme);
} else {
  readmeDotMd = path.join(__dirname, "readme.md");
  if (!fs.existsSync(readmeDotMd)) readmeDotMd = path.join(__dirname, "README.md");
}

if (!readmeDotMd || !fs.existsSync(readmeDotMd)) {
  console.error("Error: readme.md file not found!");
} else {
  zip.file("readme.md", fs.readFileSync(readmeDotMd));
}

// Check for CHANGELOG file
if (!json.changelogs) {
  changelogDotMd = path.join(__dirname, 'CHANGELOG.md');
  
  if (!fs.existsSync(changelogDotMd)) {
    changelogDotMd = path.join(__dirname, 'changelog.md');
  }
  
  if (!fs.existsSync(changelogDotMd)) {
    console.log('No changelog file found');
    changelogDotMd = null;
  }
}

const zip = new jszip();

// Add icon
if (fs.existsSync(iconFile)) {
  zip.file('icon.png', fs.readFileSync(iconFile));
} else {
  console.warn('icon.png not found!');
}

zip.file('plugin.json', fs.readFileSync(pluginJSON));

if (readmeDotMd && fs.existsSync(readmeDotMd)) {
  zip.file("readme.md", fs.readFileSync(readmeDotMd));
  console.log('Added README.md to plugin');
} else {
  console.error('Error: README.md file not found!');
}

// Add CHANGELOG if found
if (changelogDotMd && fs.existsSync(changelogDotMd)) {
  zip.file("changelog.md", fs.readFileSync(changelogDotMd));
  console.log('Added changelog.md to plugin');
}

if (!fs.existsSync(distFolder)) {
  console.error("Error: dist folder not found (build failed).");
  process.exit(1);
}

// Load dist files
loadFile('', distFolder);

zip
  .generateNodeStream({ type: 'nodebuffer', streamFiles: true })
  .pipe(fs.createWriteStream(path.join(__dirname, 'plugin.zip')))
  .on('finish', () => {
    console.log('Plugin plugin.zip written successfully.');
  });

function loadFile(root, folder) {
  const distFiles = fs.readdirSync(folder);
  distFiles.forEach((file) => {

    const stat = fs.statSync(path.join(folder, file));

    if (stat.isDirectory()) {
      zip.folder(file);
      loadFile(path.join(root, file), path.join(folder, file));
      return;
    }

    if (!/LICENSE.txt/.test(file)) {
      zip.file(path.join(root, file), fs.readFileSync(path.join(folder, file)));
    }
  });
} */