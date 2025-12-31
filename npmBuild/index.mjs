import { exec } from "child_process";
import { promisify } from "util";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import { readFile } from "fs/promises";
import { logList } from "./releaseLog.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const execAsync = promisify(exec);

// 读取package.json
const packageJsonPath = resolve(process.cwd(), "package.json");
const packageJson = JSON.parse(await readFile(packageJsonPath, "utf8"));
const { name } = packageJson;
const { version } = logList[logList.length - 1];

// 读取配置文件
const configPath = resolve(__dirname, "./config.json");
let config;
try {
  const configContent = await readFile(configPath, "utf8");
  config = JSON.parse(configContent);
} catch (error) {
  console.error("Error: 无法加载配置文件 config.json");
  console.error("请确保配置文件存在并包含必要的npm发布信息");
  process.exit(1);
}

const { npmRegistry, npmAccess, npmDistTag } = config;

// 比较版本号: 返回 -1 (a<b), 0 (a==b), 1 (a>b)
function compareVersions(a, b) {
  const aParts = String(a).split(".").map((n) => parseInt(n, 10) || 0);
  const bParts = String(b).split(".").map((n) => parseInt(n, 10) || 0);

  const maxLen = Math.max(aParts.length, bParts.length);
  for (let i = 0; i < maxLen; i++) {
    const aNum = aParts[i] ?? 0;
    const bNum = bParts[i] ?? 0;
    if (aNum > bNum) return 1;
    if (aNum < bNum) return -1;
  }
  return 0;
}

// 检查配置是否完整
function validateConfig() {
  const requiredFields = [
    "npmLoginName",
    "npmRegistry",
    "npmAccess",
    "npmDistTag",
  ];
  const missingFields = requiredFields.filter((field) => !config[field]);

  if (missingFields.length > 0) {
    console.error("Error: 配置文件缺少必要字段:", missingFields.join(", "));
    process.exit(1);
  }
}

// 检查远程版本
async function checkRemoteVersion() {
  try {
    const { stdout } = await execAsync(
      `npm view ${name} version --registry=${npmRegistry}`
    );
    // npm view fh-component-sdk version --registry=https://registry.npmjs.org/
    const remoteVersion = stdout.trim();

    const cmp = compareVersions(version, remoteVersion);
    if (cmp === 0) {
      console.log(`当前版本 ${version} 与远程版本相同，请更新版本号后再发布`);
      process.exit(1);
    }
    if (cmp < 0) {
      console.log(`当前版本 ${version} 小于远程版本 ${remoteVersion}，请更新版本号后再发布`);
      process.exit(1);
    }

    console.log(`远程版本: ${remoteVersion}, 当前版本: ${version}`);
    return true;
  } catch (error) {
    if (error.message.includes("404")) {
      console.log("包尚未发布，这是首次发布");
      return true;
    }
    console.error("检查远程版本失败:", error);
    process.exit(1);
  }
}

// npm登录
async function npmLogin() {
  try {
    // 检查是否已登录
    const { stdout: whoamiOutput } = await execAsync(
      `npm whoami --registry=${npmRegistry}`
    );
    console.log(`当前登录用户: ${whoamiOutput.trim()}`);
    return true;
  } catch (error) {
    console.log("未登录，开始登录流程...");

    try {
      // 使用npm login命令登录
      const loginCommand = `npm login --registry=${npmRegistry}`;
      console.log(`执行登录命令: ${loginCommand}`);

      const { stdout } = await execAsync(loginCommand);
      console.log("登录成功:", stdout);
      return true;
    } catch (loginError) {
      console.error("登录失败:", loginError);
      process.exit(1);
    }
  }
}

// 打包项目
async function buildProject() {
  try {
    console.log("开始打包项目...");
    await execAsync("npm run build");
    console.log("项目打包完成");
    return true;
  } catch (error) {
    console.error("项目打包失败:", error);
    process.exit(1);
  }
}

// 发布到npm
async function publishToNpm() {
  try {
    const publishCommand = `npm publish --access ${npmAccess} --tag ${npmDistTag} --registry=${npmRegistry}`;
    console.log(`执行发布命令: ${publishCommand}`);

    const { stdout } = await execAsync(publishCommand);
    console.log("发布成功:", stdout);
    return true;
  } catch (error) {
    console.error("发布失败:", error);
    process.exit(1);
  }
}

// 主函数
async function main() {
  try {
    console.log(`准备发布 ${name}@${version}`);

    // 验证配置
    validateConfig();

    // 1. 检查远程版本
    await checkRemoteVersion();

    // 2. 登录npm
    await npmLogin();

    // 3. 打包项目
    await buildProject();

    // 4. 发布到npm
    await publishToNpm();

    console.log("=================================");
    console.log(`✨ ${name}@${version} 发布成功!`);
    console.log("=================================");
  } catch (error) {
    console.error("发布过程出错:", error);
    process.exit(1);
  }
}

// 执行主函数
main().catch((error) => {
  console.error("脚本执行失败:", error);
  process.exit(1);
});
