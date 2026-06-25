const path = require("path");
const fs = require("fs");
const os = require("os");
const EventEmitter = require("events");

// 1
function logFileInfo() {
  const filePath = __filename;
  const dir = __dirname;
  console.log({ File: filePath, Dir: dir });
}
logFileInfo();

// 2
function getFileName(filePath) {
  return path.basename(filePath);
}
console.log(getFileName("/user/files/report.pdf"));

// 3
function buildPath(obj) {
  return path.format(obj);
}
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));

// 4
function getExtension(filePath) {
  return path.extname(filePath);
}
console.log(getExtension("/docs/readme.md"));

// 5
function parsePath(filePath) {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}
console.log(parsePath("/home/app/main.js"));

// 6
function isAbsolute(filePath) {
  return path.isAbsolute(filePath);
}
console.log(isAbsolute("/home/user/file.txt"));

// 7
function joinSegments(...segments) {
  return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));

// 8
function resolvePath(relativePath) {
  return path.resolve(relativePath);
}
console.log(resolvePath("./index.js"));

// 9
function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

// 10
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log(err.message);
      return;
    }
    const fileName = path.basename(filePath);
    console.log(`The ${fileName} is deleted.`);
  });
}
deleteFile("/path/to/file.txt");

// 11
function createFolder(folderPath) {
  try {
    fs.mkdirSync(folderPath);
    console.log("Success");
  } catch (err) {
    console.log(err.message);
  }
}
createFolder("./newFolder");

// 12
const emitter = new EventEmitter();
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");

// 13
emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});
emitter.emit("login", "Ahmed");

// 14
function readFileSync(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  console.log(content);
}
readFileSync("./notes.txt");

// 15
function writeFileAsync(filePath, content) {
  fs.writeFile(filePath, content, (err) => {
    if (err) {
      console.log(err.message);
      return;
    }
    console.log("File written successfully");
  });
}
writeFileAsync("./async.txt", "Async save");

// 16
function checkExists(filePath) {
  return fs.existsSync(filePath);
}
console.log(checkExists("./notes.txt"));

// 17
function getOsInfo() {
  return { Platform: os.platform(), Arch: os.arch() };
}
console.log(getOsInfo());