const shared = {
  name: "叶翔",
  greeting: "你好,我是",
  heroImage: "./img/avator.png",
  projectImages: [
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
  ],
  contact: [
    { label: "电话", value: "18487199921" },
    { label: "邮箱", value: "962010454@qq.com" },
    { label: "户籍", value: "陕西安康" },
    { label: "学历", value: "本科 / 云南农业大学" },
    { label: "年龄", value: "94年" },
  ],
  experience: [
    {
      company: "深圳三航物联科技有限责任公司",
      period: "2020.04 - 2025.06",
      role: "软件开发 / 上位机开发 / 项目开发负责人",
      content:
        "负责工业现场相关项目的软件开发与系统集成工作，包含跨平台客户端、Android 设备端、工业上位机、视觉检测系统、现场数据采集、服务器接口对接、项目部署交付与客户现场问题处理。参与并负责千里眼、智能钥匙柜、CCD 视觉检测等项目的方案规划、开发实施和持续优化。",
    },
    {
      company: "深圳合恩众旺公司",
      period: "2018.09 - 2020.03",
      role: "前端开发工程师",
      content:
        "使用 React、React Native、Flutter 等技术参与 Web 前端和移动端项目开发，负责页面功能实现、交互优化、接口联调和多端适配，积累移动端与跨平台应用开发经验。",
    },
    {
      company: "昆明卓码信息技术有限公司",
      period: "2017.06 - 2018.07",
      role: "前端开发工程师",
      content:
        "使用 Vue、HTML、JavaScript 等技术参与 Web 前端开发，负责页面开发、基础交互实现、接口数据渲染和前端问题修复，完成从学校到企业项目开发的实践积累。",
    },
  ],
};

const automationProjects = [
  {
    company: "自动化项目",
    name: "流水线物料组装搬运",
    period: "2025.12 - 2026.05",
    tags: ["VisionMaster", "TCP", "汇川机械臂", "7 轴组装", "MES 对接"],
    overview:
      "基于皮带输送、视觉定位、机械臂抓取与转盘协同的自动化组装搬运项目。物料到位后由海康 VisionMaster 进行模板匹配定位，并通过 TCP 将坐标发送给汇川机械臂完成抓取、装配与搬运。",
    responsibilities:
      "独立负责项目自动化开发流程、架构规划与技术选型；完成上位机视觉模板匹配、汇川机械臂取件逻辑、汇川 7 轴组装控制开发；规划 PLC、视觉、机械臂与 MES 之间的通讯方式，并完成本地数据与客户 MES 系统对接；结合本地知识库与 AI 辅助开发方式，加快项目迭代与问题定位。",
    outcome:
      "实现工件识别、精准定位、自动抓取与组装联动，提升产线自动化程度与组装效率；完成产量数据联网与实时展示，支持远程查看生产状态与灵活排产。",
  },
  {
    company: "自动化项目",
    name: "五轴上下料",
    period: "2025.08 - 2025.09",
    tags: ["S7-1200", "多轴协同", "联锁控制", "异常报警", "AI 知识库"],
    overview:
      "上游皮带将工件输送至工作区，接近开关检测来料后，设备通过多轴协同完成取料与放料，并输送至下游工位。",
    responsibilities:
      "独立负责项目自动化开发流程与架构规划，基于西门子 S7-1200 完成五轴上下料设备控制程序开发，包含来料检测、动作联锁、节拍控制、异常报警与现场调试；结合 AI 本地知识库，对项目资料进行关键信息提取与复用，提升开发和迭代效率。",
    outcome:
      "完成五轴设备稳定控制与上下游衔接，提升取放料流程稳定性和开发效率，为后续功能扩展与项目复用打下基础。",
  },
  {
    company: "深圳三航物联科技有限责任公司",
    name: "CCD 视觉检测",
    period: "2023.12 - 2025.06",
    tags: ["Flutter", "OpenCV", "Docker", "Clonezilla", "追溯数据"],
    overview:
      "工人扫码录入钣金编号后放置到皮带，系统触发多相机拍照，对螺钉螺帽、沉孔、丝印字符等进行模板匹配和检测；检测结果本地精简存储，并将完整数据上传工厂本地服务器，实现追溯查询。",
    responsibilities:
      "负责上位机开发流程规划，以及下位机、本地数据、远端服务器之间的数据流设计；使用 Flutter 开发上位机界面，集成 OpenCV 模板匹配算法并完成本地数据存储开发；对算法和功能模块进行拆分，使用 Docker 容器化打包部署；通过 Git 进行版本管理，并在 Ubuntu 环境下结合 Clonezilla 完成统一系统镜像部署与升级方案设计。",
    outcome:
      "有效降低混料、错料及漏检风险，提升产品出货质量稳定性；建立检测数据本地与服务器双层存储机制，实现产品数据可追溯、可查询；通过模块化部署与统一环境方案，提升系统容错能力并降低现场升级维护成本。",
  },
  {
    company: "深圳三航物联科技有限责任公司",
    name: "智能钥匙柜",
    period: "2022.03 - 2023.05",
    tags: ["Android", "人脸识别", "RFID", "Java", "MongoDB"],
    overview:
      "面向车辆钥匙管理场景的智能设备项目。用户通过人脸识别查询当日工单并领取绑定钥匙，工单完成后归还钥匙，系统自动更新线上工单状态，实现派车、用车、还车全流程数字化管理。",
    responsibilities:
      "负责上位机功能规划、多版本兼容与客户数据平台对接统筹；使用 Android 开发设备端上位机程序，集成人脸识别、扫码枪与超高频 RFID 读取器等功能；使用 Java + MongoDB 开发后端接口，并完成与客户数据平台的数据联动。",
    outcome:
      "实现车辆管理与业务平台绑定，打通派车、取钥匙、还钥匙与工单状态更新流程，推动客户车辆管理向智能化、数字化转型。",
  },
  {
    company: "深圳三航物联科技有限责任公司",
    name: "千里眼",
    period: "2020.04 - 2022.05",
    tags: ["Flutter", "Android", "iOS", "Web", "报表邮件"],
    overview:
      "面向现场排工排产、异常上报与质量追踪的移动端与 Web 协同系统。现场人员可对异常工件进行按钮触发上报、图片拍照及问题描述提交，系统自动汇总生成不良报表并邮件发送给管理人员。",
    responsibilities:
      "参与移动端和 Web 端技术架构选型及开发规划；使用 Flutter 进行移动端开发，兼容 Android 与 iOS 并完成应用上架；针对应用稳定性、多平台兼容性及客户使用便捷性进行优化。",
    outcome:
      "帮助客户实现排工排产与异常数据上报数字化，提高现场质量监测效率和管理透明度。",
  },
];

const resumes = {
  flutter: {
    slug: "flutter-yx",
    role: "Flutter 跨平台开发工程师",
    profile: "Flutter / Android / iOS / Web / Desktop / 工业上位机",
    positioning:
      "9 年软件开发与工业项目交付经验，长期负责 Flutter 跨平台应用、Android 设备端、Web 协同系统和工业上位机界面开发。熟悉从业务流程拆解、界面交互、接口联调、本地数据存储、应用上架到现场部署的完整闭环，能把移动端、多端 UI 和工业现场数据链路稳定落地。",
    highlights: [
      { value: "9 年", label: "软件开发与交付经验" },
      { value: "5 端", label: "Android / iOS / Web / Desktop / 设备端" },
      { value: "5 项", label: "跨平台与工业上位机项目" },
      { value: "4h → 1h", label: "系统部署交付提效" },
    ],
    evidence: [
      "使用 Flutter 交付移动端、Web 协同和 Desktop 上位机界面，覆盖现场填报、报表汇总、视觉检测和设备交互场景。",
      "熟悉 Android / iOS 多端适配、接口联调、本地数据存储、应用上架、版本管理和现场升级维护。",
      "能把 PLC、视觉、机械臂、MES / 服务器和客户端体验串联起来，形成可交付、可追溯、可维护的应用链路。",
    ],
    systemFlow: [
      { key: "Flutter", title: "跨平台 UI", detail: "Android / iOS / Web / Desktop 多端界面与业务流程开发" },
      { key: "Device", title: "设备端", detail: "扫码枪 / RFID / 人脸识别 / 工业现场交互" },
      { key: "Vision", title: "视觉检测", detail: "OpenCV 模板匹配 / VisionMaster / 多相机检测结果展示" },
      { key: "Data", title: "数据链路", detail: "本地存储 / Java + MongoDB / MES / 客户服务器" },
    ],
    skills: [
      {
        title: "Flutter 跨平台",
        items: ["Flutter", "Dart", "Android", "iOS", "Web", "Desktop", "多端适配", "应用上架"],
      },
      {
        title: "客户端工程",
        items: ["页面状态管理", "接口联调", "本地数据存储", "扫码 / RFID / 人脸识别设备接入", "异常上报与报表流程"],
      },
      {
        title: "工业上位机",
        items: ["Flutter Desktop 上位机", "OpenCV 模板匹配", "VisionMaster", "PLC / 视觉 / MES 数据协同", "现场联调"],
      },
      {
        title: "部署与协作",
        items: ["Linux Ubuntu", "Docker", "Git", "Clonezilla", "系统镜像部署", "版本管理", "模块化打包"],
      },
      {
        title: "工程效能",
        items: ["AI 辅助开发流程", "本地知识库搭建", "功能插件开发", "代码生成", "开发提效"],
      },
    ],
    projectBullets: [
      "千里眼：Flutter 移动端与 Web 协同，实现异常上报、报表汇总和邮件通知。",
      "CCD 视觉检测：Flutter Desktop 上位机 + OpenCV 模板匹配 + Docker 部署 + 双层数据存储追溯。",
      "智能钥匙柜：Android 设备端 + 人脸识别 / 扫码枪 / RFID + Java MongoDB 后端对接。",
      "流水线物料组装搬运：VisionMaster 定位 + TCP 坐标传输 + MES 数据对接。",
    ],
    projects: automationProjects,
    experience: shared.experience,
    evaluation: [
      "具备 Flutter 跨平台、Android 设备端、Web 协同、工业上位机和自动化现场集成的复合开发经历。",
      "能围绕招聘方关注的多端适配、性能稳定、接口联调、项目交付和现场问题定位推进工作。",
      "重视可维护性和交付效率，熟悉 Docker、Git、Clonezilla 等工具在工业现场部署和版本管理中的应用。",
      "学习能力强，能够将 AI 辅助开发、本地知识库和模块化开发方法应用到实际项目中。",
    ],
  },
  csharp: {
    slug: "c-yx",
    role: "C# / WPF 上位机开发工程师",
    profile: "C# / .NET / WPF / Windows 上位机 / 设备通讯 / PLC / 视觉 / MES",
    positioning:
      "具备 C# / .NET / WPF 和工业上位机开发经验，熟悉 Windows 客户端界面、设备通讯、数据采集、异常报警、视觉检测结果展示、PLC / 机械臂 / MES 协同和现场联调。能从设备动作、通讯协议、上位机流程和数据追溯四个层面拆解需求，推动工业软件稳定交付。",
    highlights: [
      { value: "9 年", label: "开发与项目交付经验" },
      { value: "C# / WPF", label: "Windows 上位机开发方向" },
      { value: "TCP / Modbus", label: "设备通讯与数据采集" },
      { value: "PLC / 视觉 / MES", label: "工业现场集成链路" },
    ],
    evidence: [
      "具备 C#、.NET、WPF、Windows 上位机和工业客户端开发经验，可围绕设备通讯、界面状态、报警日志和数据采集组织应用结构。",
      "熟悉 TCP/IP、Modbus TCP/485、串口、PLC、VisionMaster、OpenCV、MES 对接等工业现场常见链路。",
      "参与和负责多个自动化项目的需求梳理、通讯规划、上位机流程、现场联调、部署交付和后续维护。",
    ],
    systemFlow: [
      { key: "C#", title: "上位机界面", detail: "C# / .NET / WPF / Windows 客户端流程与状态展示" },
      { key: "Comm", title: "设备通讯", detail: "TCP/IP / Modbus / 串口 / PLC 数据读写与异常处理" },
      { key: "Vision", title: "视觉集成", detail: "VisionMaster / OpenCV / 多相机检测 / 结果追溯" },
      { key: "MES", title: "数据集成", detail: "本地存储 / MES / 客户服务器 / 产量与质量数据上传" },
    ],
    skills: [
      {
        title: "C# 上位机",
        items: ["C#", ".NET", "WPF", "Windows 上位机", "界面状态管理", "报警日志", "部署维护"],
      },
      {
        title: "设备通讯",
        items: ["TCP/IP", "Modbus TCP/485", "串口通讯", "PLC 数据交互", "设备状态采集", "异常处理"],
      },
      {
        title: "自动化集成",
        items: ["西门子 S7-1200", "汇川 PLC", "SCL/LAD", "ST/LD", "机械臂协同", "现场联调"],
      },
      {
        title: "视觉与数据",
        items: ["VisionMaster", "OpenCV", "多相机检测", "本地数据存储", "MES 对接", "质量追溯"],
      },
      {
        title: "工程交付",
        items: ["Git", "Docker", "Clonezilla", "系统镜像部署", "需求梳理", "技术选型", "客户现场问题处理"],
      },
    ],
    projectBullets: [
      "流水线物料组装搬运：视觉定位、TCP 坐标传输、机械臂抓取装配和 MES 数据对接。",
      "五轴上下料：S7-1200 控制来料检测、动作联锁、节拍控制、异常报警和现场调试。",
      "CCD 视觉检测：上位机检测流程、OpenCV 模板匹配、多相机结果展示和双层数据追溯。",
      "智能钥匙柜：设备端流程、人脸识别、扫码枪、RFID 和后端数据平台联动。",
    ],
    projects: [
      {
        company: "自动化项目",
        name: "流水线物料组装搬运",
        period: "2025.12 - 2026.05",
        tags: ["C# / WPF", "TCP 通讯", "VisionMaster", "PLC / MES", "现场联调"],
        overview:
          "基于皮带输送、视觉定位、机械臂抓取与转盘协同的自动化组装搬运项目。物料到位后由海康 VisionMaster 进行模板匹配定位，并通过 TCP 将坐标发送给汇川机械臂完成抓取、装配与搬运。",
        responsibilities:
          "负责上位机与自动化流程规划，梳理 PLC、视觉、机械臂与 MES 之间的通讯方式；完成视觉模板匹配、坐标传输、机械臂取件逻辑、7 轴组装控制和本地数据 / 客户 MES 对接；围绕现场节拍、异常状态和联调问题持续迭代。",
        outcome:
          "实现工件识别、精准定位、自动抓取与组装联动，提升产线自动化程度与组装效率；完成产量数据联网与实时展示，支持远程查看生产状态与灵活排产。",
      },
      {
        company: "自动化项目",
        name: "五轴上下料",
        period: "2025.08 - 2025.09",
        tags: ["S7-1200", "设备通讯", "联锁控制", "异常报警", "现场调试"],
        overview:
          "上游皮带将工件输送至工作区，接近开关检测来料后，设备通过多轴协同完成取料与放料，并输送至下游工位。",
        responsibilities:
          "负责五轴上下料设备的控制流程梳理和现场联调，基于西门子 S7-1200 完成来料检测、动作联锁、节拍控制、异常报警和上下游衔接逻辑；同步沉淀项目资料，便于后续上位机和设备状态扩展。",
        outcome:
          "完成五轴设备稳定控制与上下游衔接，提升取放料流程稳定性和开发效率，为后续功能扩展与项目复用打下基础。",
      },
      {
        company: "深圳三航物联科技有限责任公司",
        name: "CCD 视觉检测",
        period: "2023.12 - 2025.06",
        tags: ["工业上位机", "OpenCV", "数据采集", "Docker", "追溯数据"],
        overview:
          "工人扫码录入钣金编号后放置到皮带，系统触发多相机拍照，对螺钉螺帽、沉孔、丝印字符等进行模板匹配和检测；检测结果本地精简存储，并将完整数据上传工厂本地服务器，实现追溯查询。",
        responsibilities:
          "负责上位机开发流程规划、检测流程界面、本地数据、远端服务器和现场部署方案；集成 OpenCV 模板匹配算法并完成本地数据存储开发；对算法和功能模块进行拆分，使用 Docker 容器化打包部署，并结合 Git 与 Clonezilla 完成统一系统镜像部署与升级方案设计。",
        outcome:
          "有效降低混料、错料及漏检风险，提升产品出货质量稳定性；建立检测数据本地与服务器双层存储机制，实现产品数据可追溯、可查询；通过模块化部署与统一环境方案，提升系统容错能力并降低现场升级维护成本。",
      },
      automationProjects[3],
      automationProjects[4],
    ],
    experience: shared.experience,
    evaluation: [
      "具备 C# / WPF 上位机、设备通讯、视觉检测、PLC 自动化控制和现场数据集成的复合经历。",
      "能围绕 Windows 上位机、通讯协议、报警日志、数据采集、MES 对接和现场联调推进项目落地。",
      "重视系统稳定性、可维护性和可复用性，熟悉 Git、Docker、Clonezilla 等工具在工业现场部署和版本管理中的应用。",
      "学习能力强，能够将 AI 辅助开发、本地知识库和模块化开发方法应用到实际项目中，提升资料理解、代码开发和问题定位效率。",
    ],
  },
};

window.resumeData = { shared, resumes, defaultResumeKey: "flutter" };
