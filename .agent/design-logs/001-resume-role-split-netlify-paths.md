# 设计日志 001：简历角色拆分与 Netlify 路径
**状态：** [COMPLETED]
**日期：** 2026-07-05
**相关日志：** 未发现

## 1. 背景与问题

当前简历网站只有一份中文简历，内容集中在自动化开发、上位机、Flutter、Android、机器视觉、PLC 和部署交付经验。用户希望把这份简历重新设计成两个面向招聘岗位的版本，并部署到 Netlify，通过不同链接访问：

- `/flutter-yx/`：Flutter 跨平台开发简历。
- `/c-yx/`：C# / WPF 上位机开发简历。

用户已确认 C# / WPF 是真实经历，应直接作为核心简历方向书写，不能写成“岗位匹配版”或弱化表达。设计需要参考 BOSS 上 5 年以上 Flutter 开发、C# 上位机开发岗位要求，优化现有简历样式，并用颜色突出关键信息。

## 2. 用户需求

1. **问：** 两份简历要用一个 Netlify 站点还是两个站点？
   **答：** 默认使用一个 Netlify 站点，通过 `/flutter-yx/` 和 `/c-yx/` 两个路径访问，除非实现时发现硬性阻塞。

2. **问：** C# 简历应如何定位？
   **答：** 直接写成 C# / WPF 上位机开发简历。用户有 C# / WPF 经验；Flutter 上位机经验属于同类上位机工作，可在准确前提下按 C# / WPF 上位机能力表达。

3. **问：** 是否在实现前参考 BOSS 招聘需求？
   **答：** 是，但必须在需求设计确认之后进行。BOSS 招聘需求只用于提炼岗位关键词和校准措辞，不能虚构经历。

4. **问：** 样式方向是什么？
   **答：** 保留当前简历网站基础，降低视觉突兀感，强化层级，用克制的颜色突出岗位方向、核心技能和项目成果。

## 3. 调研

### 领域

中文招聘简历关键词匹配、角色定向简历设计、Netlify 静态路径发布、响应式简历界面优化。

### 参考来源

1. **BOSS：Flutter 开发工程师 5-10 年 / 5 年以上岗位搜索结果** - 岗位要求集中在 Flutter、Android/iOS 经验、跨平台架构、性能优化、核心模块开发、SDK/API 接入和工程交付。说明 Flutter 版应聚焦跨平台开发，而不是泛泛写自动化经历。
2. **BOSS：C# / WPF / 上位机开发工程师 5-10 年岗位搜索结果** - 岗位要求集中在 C#、WPF、.NET、Windows 上位机软件、设备通讯、PLC/Modbus/TCP/串口通讯、相机/视觉集成、数据采集、异常报警、现场调试和文档交付。说明 C# 版应聚焦工业上位机开发。
3. **Netlify 配置资料** - `netlify.toml` 支持 build `command` / `publish` 配置，也支持 redirect / rewrite 规则。若构建产物直接生成两个静态目录，就可以用一个 Netlify 站点承载两个路径。
4. **项目代码地图与预扫描** - 当前项目是纯浏览器 SPA，核心文件为 `src/resume-data.js`、`src/app.js`、`src/styles.css`、`scripts/build-static.mjs` 和 `netlify.toml`。最小方案是扩展现有静态构建，不引入新框架或服务端。

### 提炼原则

- 简历首屏必须直接给出目标岗位和证据关键词；过宽的复合型描述会削弱招聘匹配度。
- 两份简历共享真实项目事实，但强调角度不同：Flutter 版突出跨平台 UI、应用交付和多端适配；C# 版突出 Windows 上位机、设备通讯、数据采集和现场联调。
- Netlify 可以从一个发布目录提供两个静态路径，比维护两个站点更简单。
- 公开简历页面应谨慎展示手机号、年龄等个人信息，除非用户明确要求完整公开。

### 采用模式

- **变体数据模式：** 用 `flutter` 和 `csharp` 两个稳定 key 保存简历变体，姓名、头像、联系方式和项目基础事实尽量复用。
- **静态目录模式：** 构建结果生成 `docs/flutter-yx/index.html` 和 `docs/c-yx/index.html`，链接稳定，不依赖查询参数。
- **角色证据块：** 增加或强化目标岗位、核心技能、代表项目、项目成果等区块，用视觉强调 `Flutter`、`C#`、`WPF`、`.NET`、`TCP`、`Modbus`、`PLC`、`Vision`、`MES` 等关键词。
- **克制高亮色：** 以中性色为主，每个简历版本最多使用 1-2 个强调色。颜色用于表达信息层级，不做装饰堆叠。

### 避免模式

- **虚构简历经历：** 不能编造项目成果、公司经历或不存在的技术使用。用户确认有 C# / WPF 经历，因此可以直接写，但项目细节仍要保持真实一致。
- **默认维护两套代码或两个 Netlify 站点：** 维护成本更高，对简历内容没有直接收益。
- **过度装饰化重设计：** 简历页面需要快速浏览和可信度，不适合夸张 hero、大量嵌套卡片或单一强色系。
- **只用查询参数区分版本：** `?role=flutter` 虽然实现简单，但不如 `/flutter-yx/`、`/c-yx/` 专业和好记。

### 调研结论

采用一个静态 Netlify 站点，生成两个直接访问路径。数据层拆分为共享信息和两个岗位变体，渲染层继续复用，样式调整为更克制、更适合招聘浏览的简历界面。C# 版直接写成 C# / WPF 上位机开发简历，使用 BOSS 岗位常见关键词：C#、.NET、WPF、Windows 上位机、设备通讯、TCP/IP、Modbus、串口、PLC/视觉/MES 集成、数据采集、报警日志、现场联调、部署维护。

## 4. 代码库分析

- **已有可复用方案：** 当前 SPA 已有结构化简历数据 `src/resume-data.js`、浏览器端渲染器 `src/app.js`、响应式样式 `src/styles.css`、静态构建脚本 `scripts/build-static.mjs`、本地服务器 `server.mjs`、Netlify 配置 `netlify.toml` 和测试 `test/resume-page.test.mjs`。
- **复用决策：** 复用现有静态 SPA 和构建流程。新增简历变体数据并输出两个静态目录。不引入 React、Vite、前端路由或服务端。
- **相关文件：** `index.html`、`src/resume-data.js`、`src/app.js`、`src/styles.css`、`scripts/build-static.mjs`、`server.mjs`、`netlify.toml`、`test/resume-page.test.mjs`。
- **现有模式：** 内容集中在 `window.resumeData`；渲染器对 HTML 做转义，并用模板字符串生成区块；构建脚本把 `index.html`、`src/`、`img/` 复制到 `docs/`。
- **与调研结论的匹配：** 当前一份简历覆盖面太宽，不适合岗位定向投递；但已有结构化数据，适合扩展为多简历版本。
- **依赖：** 构建脚本使用 Node 内置模块；测试使用 `playwright-core` 开发依赖；部署使用 Netlify 静态托管。

## 5. 技术约束与风险

- **安全 / 隐私：** 当前简历包含电话、邮箱、年龄和户籍。公开 Netlify 页面建议隐藏或弱化手机号和年龄，除非用户明确要求完整公开。
- **运维风险：** `docs/` 是构建产物。手动修改 `docs/` 会被 `npm run build` 覆盖。
- **破坏性变更：** 现有测试假设只有一个 `resume` 对象和一个 `docs/index.html` 输出，改成多版本后需要同步更新测试。
- **路由风险：** 如果每个路径都有自己的 `index.html`，Netlify 不需要复杂 SPA fallback；这是更稳的方案。
- **脏工作区风险：** 当前已有本任务前的未提交改动：`.gitignore`、`src/resume-data.js`、`docs/src/resume-data.js`、`test/resume-page.test.mjs`、`netlify.toml` 和 `.reasonix/`。实现时必须保留这些改动，不能误回退。
- **缓解措施：** 保持改动范围小；先更新测试；通过构建脚本重新生成 `docs/`；本地验证 `/flutter-yx/` 和 `/c-yx/`。

## 6. 方案

### 成功标准

网站构建后能生成两份中文简历：`/flutter-yx/` 对应 Flutter 跨平台开发，`/c-yx/` 对应 C# / WPF 上位机开发。两份简历都要视觉更精修、移动端可读，并包含各自岗位关键词和项目证据。

### 逻辑流程

1. 把简历数据重构为共享基础信息和两个变体：`flutter`、`csharp`。
2. 修改渲染器，根据构建时注入或当前路径选择活动变体，并用同一套布局渲染。
3. 修改构建脚本，生成 `docs/flutter-yx/index.html` 和 `docs/c-yx/index.html`，并保证共享资源路径可用。
4. 仅在静态目录无法覆盖访问需求时修改 `netlify.toml` 重定向；优先使用真实静态目录。
5. 优化 CSS：降低突兀感，强化信息层级，使用克制的岗位强调色。
6. 更新自动化测试，覆盖两个简历变体、直接路径构建输出、UTF-8 中文内容和响应式安全约束。

### 数据结构 / 结构变更

计划使用类似结构：

```js
const shared = {
  name: "叶翔",
  heroImage: "./img/avator.png",
  contact: [...],
  baseProjects: [...],
  experience: [...],
};

const resumes = {
  flutter: {
    slug: "flutter-yx",
    role: "Flutter 跨平台开发工程师",
    profile: "...",
    highlights: [...],
    skills: [...],
    projects: [...],
  },
  csharp: {
    slug: "c-yx",
    role: "C# / WPF 上位机开发工程师",
    profile: "...",
    highlights: [...],
    skills: [...],
    projects: [...],
  },
};

window.resumeData = { shared, resumes };
```

### 需要修改的文件

| 文件 | 动作 | 说明 |
|------|------|------|
| `src/resume-data.js` | 修改 | 拆分共享数据和 Flutter / C# 两份简历变体，重写中文简历文案。 |
| `src/app.js` | 修改 | 选择并渲染当前简历变体，保留 HTML 转义和基础区块结构。 |
| `src/styles.css` | 修改 | 优化布局、层级、颜色高亮和移动端表现。 |
| `index.html` | 修改 | 如有需要，提供活动变体启动配置和稳定资源路径。 |
| `scripts/build-static.mjs` | 修改 | 生成两个可部署路径目录。 |
| `server.mjs` | 必要时修改 | 确保本地能访问 `/flutter-yx/` 和 `/c-yx/`。 |
| `netlify.toml` | 必要时修改 | 保留 build/publish 配置；只有静态目录无法满足时再添加重定向。 |
| `test/resume-page.test.mjs` | 修改 | 更新测试以覆盖两个简历版本和新构建输出。 |
| `docs/` | 生成 | 由 `npm run build` 重新生成，不手工编辑。 |

### 收尾步骤

- 实现完成后将设计日志状态改为 `[IMPLEMENTED - NEED TESTING]`。
- 更新设计日志索引。
- 把第 7 节未完成验证项复制到 `.agent/current-status.md` 的 Active TODOs。
- 测试通过后按项目 git 流程提交和推送。

## 7. 验证计划

- [x] 修改数据、渲染、样式和构建后，`npm test` 通过。
- [x] `npm run build` 生成 `docs/flutter-yx/index.html` 和 `docs/c-yx/index.html`。
- [x] 本地服务器能打开 `http://127.0.0.1:5180/flutter-yx/` 和 `http://127.0.0.1:5180/c-yx/`。
- [x] Flutter 页面首屏明确展示 `Flutter 跨平台开发工程师`，并包含 Flutter / Android / iOS / Web / Desktop 关键词。
- [x] C# 页面首屏明确展示 `C# / WPF 上位机开发工程师`，并包含 C# / .NET / WPF / 设备通讯 / PLC / 视觉 / MES 关键词。
- [x] 桌面端和移动端截图无文字重叠、首屏布局断裂或关键信息不可读问题。
- [x] 部署前复核公开页面中的个人信息暴露范围。

## 8. 实施记录

2026-07-05：用户明确要求执行本计划，开始实施。基线 `npm test` 已运行通过：23 个测试全部通过。实施时保留现有未提交改动，不手动编辑 `docs/` 生成内容。

2026-07-05：按 TDD 增加红灯测试，覆盖 `shared/resumes` 数据结构、Flutter / C# 角色关键词、构建输出、目录 URL、本地服务和 `docs/ai` 保留。红灯 `npm test` 失败 8 项，失败点符合未实现能力。

2026-07-05：实现 `src/resume-data.js`、`src/app.js`、`src/styles.css`、`scripts/build-static.mjs`、`server.mjs`、`index.html` 和测试更新。构建产物生成 `docs/flutter-yx/index.html` 与 `docs/c-yx/index.html`，嵌套页面使用共享 `../src` 和 `../img` 资源。`docs/ai` 因项目记忆规则需要保留，构建脚本和测试清理逻辑均已保护该目录。

2026-07-05：验证完成。`npm test` 通过 26 项；`npm run build` 通过；本地 HTTP 请求 `/flutter-yx/` 与 `/c-yx/` 均返回 200；浏览器桌面和移动视口检查无水平溢出、无可见元素越界，两个角色页面关键词无缺失。公开页面仍展示电话、邮箱、户籍、学历和年龄，这是现有数据的延续；后续上线前如需降低隐私暴露，可单独调整联系信息策略。
