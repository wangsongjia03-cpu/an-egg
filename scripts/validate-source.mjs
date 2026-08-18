import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "docs/demo/index.html",
  "docs/demo/styles.css",
  "docs/demo/app.js",
  "docs/demo/vocab.js",
  "docs/assets/island/egg-island.png",
  "docs/assets/brand/an-egg-app-icon.png",
  "desktop/main.cjs",
  "desktop/preload.cjs",
  "desktop/renderer/pet.html",
  "desktop/renderer/pet.js",
  "desktop/build/an-egg.ico",
  "desktop/build/an-egg-tray.ico",
];

const problems = [];
for (const relative of required) {
  if (!fs.existsSync(path.join(root, relative))) problems.push(`缺少文件：${relative}`);
}

const numberedAssets = (folder, prefix) => fs.readdirSync(path.join(root, folder)).filter((name) => new RegExp(`^${prefix}-\\d+\\.png$`).test(name));
const counts = {
  pets: numberedAssets("docs/assets/pets", "pet").length,
  food: numberedAssets("docs/assets/items", "food").length,
  props: numberedAssets("docs/assets/items", "prop").length,
  records: fs.readdirSync(path.join(root, "docs/assets/records")).filter((name) => name.endsWith(".jpg")).length,
};
if (counts.pets !== 9) problems.push(`角色素材应为 9 个，当前 ${counts.pets} 个`);
if (counts.food !== 10) problems.push(`食物素材应为 10 个，当前 ${counts.food} 个`);
if (counts.props !== 9) problems.push(`道具素材应为 9 个，当前 ${counts.props} 个`);
if (counts.records !== 7) problems.push(`唱片封面应为 7 张，当前 ${counts.records} 张`);

for (const relative of ["docs/demo/app.js", "docs/demo/vocab.js", "desktop/main.cjs", "desktop/preload.cjs", "desktop/renderer/pet.js"]) {
  const result = spawnSync(process.execPath, ["--check", path.join(root, relative)], { encoding: "utf8" });
  if (result.status !== 0) problems.push(`${relative} 语法错误：${result.stderr.trim()}`);
}

const packageJson = JSON.parse(fs.readFileSync(path.join(root, "desktop/package.json"), "utf8"));
if (packageJson.version !== "1.2.0") problems.push(`桌面版版本号应为 1.2.0，当前 ${packageJson.version}`);

const appSource = fs.readFileSync(path.join(root, "docs/demo/app.js"), "utf8");
const mainSource = fs.readFileSync(path.join(root, "desktop/main.cjs"), "utf8");
const preloadSource = fs.readFileSync(path.join(root, "desktop/preload.cjs"), "utf8");
const indexSource = fs.readFileSync(path.join(root, "docs/demo/index.html"), "utf8");

const quoteCount = (appSource.match(/"source":\s*"《/g) || []).length;
if (quoteCount !== 76) problems.push(`歌词语录应为 76 条，当前 ${quoteCount} 条`);

const featureChecks = [
  [appSource, '{ id: "cream", label: "奶白色"', "奶白色领养蛋"],
  [appSource, '{ id: "yellow", label: "淡黄色"', "淡黄色领养蛋"],
  [appSource, '{ id: "purple", label: "淡紫色"', "淡紫色领养蛋"],
  [appSource, "setupAdoption", "三颗蛋领养流程"],
  [indexSource, 'id="exit-app-button"', "完全退出按钮"],
  [indexSource, 'id="reset-app-button"', "重置按钮"],
  [mainSource, 'ipcMain.handle("app:quit"', "退出 IPC"],
  [mainSource, 'ipcMain.handle("app:reset"', "重置 IPC"],
  [preloadSource, 'quitApp:', "退出桥接"],
  [preloadSource, 'resetApp:', "重置桥接"],
];
for (const [source, signature, feature] of featureChecks) {
  if (!source.includes(signature)) problems.push(`缺少功能：${feature}`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

console.log(`An Egg 源码检查通过：${counts.pets} 个角色，${counts.food} 种食物，${counts.props} 个道具，${counts.records} 张唱片，${quoteCount} 条歌词语录。`);
