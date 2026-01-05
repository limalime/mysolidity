const path = require('path');
const fs = require('fs');
const jszip = require('jszip');

const iconFile = path.join(__dirname, 'icon.png');
const pluginJSON = path.join(__dirname, 'plugin.json');
const distFolder = path.join(__dirname, 'dist');
const json = JSON.parse(fs.readFileSync(pluginJSON, 'utf8'));
let readmeDotMd;
let changelogDotMd; // Initialize as undefined

// Check for README file
if (!json.readme) {
  readmeDotMd = path.join(__dirname, 'readme.md');
  if (!fs.existsSync(readmeDotMd)) {
    readmeDotMd = path.join(__dirname, './readme.md');
    if (!fs.existsSync(readmeDotMd)) {
      console.warn('No README.md or readme.md file found!');
      readmeDotMd = null;
    }
  }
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
}