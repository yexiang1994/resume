# 测试记录

## 2026-07-05 - DL-001 基线
- 命令：`npm test`
- 环境：Windows / PowerShell，Node 使用项目本地 `package.json` 脚本。
- 结果：通过，23 个测试全部通过。
- 失败：无。
- 证据：`node --test test/resume-page.test.mjs` 输出 `# pass 23`、`# fail 0`。
- 后续：新增两个角色路径和构建输出测试后重新运行。

## 2026-07-05 - DL-001 红灯测试
- 命令：`npm test`
- 环境：Windows / PowerShell，Node 使用项目本地 `package.json` 脚本。
- 结果：失败，26 个测试中 8 个失败。
- 失败：服务端目录路径、双角色数据、渲染器路径选择、构建输出、`docs/ai` 保留和联系区 active resume 变量均未实现。
- 证据：输出包含 `# fail 8`。
- 后续：按失败点实现数据变体、构建、服务端和渲染器。

## 2026-07-05 - DL-001 自动化测试
- 命令：`npm test`
- 环境：Windows / PowerShell，Node 使用项目本地 `package.json` 脚本。
- 结果：通过，26 个测试全部通过。
- 失败：无。
- 证据：`node --test test/resume-page.test.mjs` 输出 `# pass 26`、`# fail 0`。
- 后续：继续执行构建和浏览器验收。

## 2026-07-05 - DL-001 静态构建
- 命令：`npm run build`
- 环境：Windows / PowerShell，Node 使用项目本地 `package.json` 脚本。
- 结果：通过，生成 `docs` 静态站点。
- 失败：无。
- 证据：输出 `Static files generated in D:\work\ai\resume-interface\docs`。
- 后续：本地服务验证 `/flutter-yx/` 和 `/c-yx/`。

## 2026-07-05 - DL-001 本地 HTTP 验证
- 命令：启动 `node server.mjs`，用 `Invoke-WebRequest` 请求 `http://127.0.0.1:5180/flutter-yx/` 和 `http://127.0.0.1:5180/c-yx/`。
- 环境：Windows / PowerShell，本地端口 `5180`。
- 结果：通过，两个路径均返回 HTTP 200，HTML 中包含对应角色标题。
- 失败：无。
- 证据：`/flutter-yx/ 200 role-html=True`，`/c-yx/ 200 role-html=True`。
- 后续：浏览器渲染和响应式验证。

## 2026-07-05 - DL-001 浏览器响应式验收
- 命令：本地服务 `node server.mjs`，浏览器访问 `/flutter-yx/` 与 `/c-yx/`，分别检查 `1366x900` 和 `390x844` 视口。
- 环境：Codex 内置浏览器，本地端口 `5180`。
- 结果：通过，两个角色标题正确；Flutter 关键词 `Flutter / Android / iOS / Web / Desktop` 无缺失；C# 关键词 `C# / .NET / WPF / 设备通讯 / PLC / 视觉 / MES` 无缺失；桌面和移动视口均无水平溢出，未检测到可见元素越界。
- 失败：无。
- 证据：浏览器审计返回四个场景 `horizontalOverflow=false`、`visibleProblemElements=[]`；关键词检查 `missing=[]`。
- 后续：无。

## 2026-07-05 - DL-001 最终复测
- 命令：`npm test`、`npm run build`，并用 `Invoke-WebRequest` 检查两个本地路径。
- 环境：Windows / PowerShell，Node 使用项目本地 `package.json` 脚本，本地端口 `5180`。
- 结果：通过，`npm test` 为 26/26，通过；`npm run build` 通过；两个本地路径均返回 HTTP 200 且 HTML 含对应角色标题。
- 失败：无。
- 证据：测试输出 `# pass 26`、`# fail 0`；构建输出 `Static files generated in D:\work\ai\resume-interface\docs`；HTTP 检查输出 `role-html=True`。
- 后续：无。

## 2026-07-05 - DL-001 Netlify 生产部署
- 命令：`npm test`、`npm run build`、`npx --yes netlify-cli deploy --prod --dir=docs --site=24ea043c-5692-41b1-aa65-43313f047b8c --message "Deploy role split resume paths" --json`，并用 `Invoke-WebRequest` 检查公网路径与线上资源。
- 环境：Windows / PowerShell，Netlify 站点 `ye-xiang`，生产域名 `https://ye-xiang.netlify.app`。
- 结果：通过，生产部署成功；`/flutter-yx/` 与 `/c-yx/` 均返回 HTTP 200；线上 `resume-data.js` 和 `app.js` 包含新版本角色数据和路径选择逻辑。
- 失败：无。HTML-only 关键词检查无法看到 JS 渲染正文，改为检查页面 HTML 注入、线上数据脚本和 app 脚本。
- 证据：Netlify deploy id `6a4a503d756672785013494f`；日志 `https://app.netlify.com/projects/ye-xiang/deploys/6a4a503d756672785013494f`；公网检查输出 `/flutter-yx/ status=200 missing=`、`/c-yx/ status=200 missing=`、`resume-data.js status=200 missing=`、`app.js status=200 missing=`。
- 后续：无。
