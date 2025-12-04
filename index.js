#!/usr/bin/env node

const fs = require("fs");
const path = require("path"); 

function createReadme() {
  const projectPath = process.cwd();
  const readmePath = path.join(projectPath, "README.md");
  let projectName = "project-name";

  if (fs.existsSync(readmePath)) {
    console.log("❌ README.md already exists in this folder.");
    process.exit(1);
  }

  try {
    const pkg = require(path.join(projectPath, "package.json")); 
    projectName = pkg.name;
  } catch (e) {
    console.log("❌ package.json not found in this folder.");
  }

  const content =  fs.readFileSync(path.join(__dirname, "template.md"), "utf-8").replaceAll("projectName", projectName);

  fs.writeFileSync(readmePath, content);
  console.log("✅ README.md generated successfully!");
}

createReadme();
