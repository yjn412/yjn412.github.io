export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  highlights: string[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  courses: string[];
}

export interface Skill {
  name: string;
  level: string; // expert | advanced | intermediate
}

export const personalInfo = {
  name: "杨骏楠",
  nameEn: "Junnan Yang",
  title: "工艺工程师 / 项目工程师",
  tagline: "材料科学与工程硕士 | 半导体工艺 · 跨国项目管理 · 质量工程",
  email: "yangjn2002@yeah.net",
  phone: "17716876229",
  location: "中国",
  age: 23,
  github: "",
  linkedin: "",
  aboutMe: [
    "材料科学与工程硕士，有一定化学基础，熟悉机械结构、流体力学、热力学等物理知识；具备扎实的工科背景，精通材料工艺与项目管理。",
    "英语可作为工作语言，口语流利。",
    "在南昌华勤核心项目中，独立负责跨国设备导入全流程管理，具备出色的跨文化沟通与风险评估能力。",
  ],
};

export const experiences: Experience[] = [
  {
    company: "江苏先导微电子科技有限公司",
    role: "工艺工程师",
    period: "2026/3 - 至今",
    highlights: [
      "操作真空镀膜机台运用溅射工艺(PVD)在玻璃、PET、CPI 等不同基底完成 ITO 靶材镀膜作业",
      "收集整理不同掺杂比例 ITO 靶材以及叠层工艺在不同工艺参数下的各类性能数据（方阻、透过率、载流子浓度迁移率等）",
      "测验不同退火条件（温度、退火时间等）前后材料性能变化",
      "操作实验仪器对镀膜后的材料进行测验（分光仪、台阶仪、方阻测试仪、霍尔测试仪、表征分析仪器 SEM、XRD 等）",
      "进行机台点检、保养、更换零部件、更换靶材等半导体设备维护",
    ],
  },
  {
    company: "南昌华勤电子科技有限公司",
    role: "项目工程师",
    period: "2025/7 - 2026/2",
    highlights: [
      "独立负责海外客户新设备从 DFM 评估、制造、调试到量产的全周期管理，确保项目按计划节点交付",
      "作为核心对接窗口，每周向海外客户进行进度汇报，精准传递技术需求，高效处理客户反馈并完成闭环，因出色服务获得客户书面感谢",
      "全面管理供应商设备制造、人员部署及国际物流安排",
      "在部门前期资源紧张（2 人管理 100+台设备）的情况下，高效规划每日设备调试计划与备件库存，确保生产连续性",
      "设备到厂后进行调试和精度校准（轴精度，机构重复稳定性，视觉，动静态标定，传感器等）并完成数据收集和监测",
    ],
  },
  {
    company: "宁波合盛集团有限公司",
    role: "质量工程师（实习）",
    period: "2024/6 - 2024/8",
    highlights: [
      "执行从原材料到成品的全流程质量检验，确保出厂产品 100% 符合标准",
      "负责来料抽样检测，核对规格与工艺要求，从源头保障产品质量",
      "收集分析客户质量反馈，推动实施改进措施，助力产品合格率提升",
      "参与质量异常处理，协调跨部门制定改进方案，降低质量风险",
    ],
  },
];

export const education: Education[] = [
  {
    school: "新加坡国立大学",
    degree: "材料科学与工程 硕士",
    period: "2024/8 - 2025/6",
    courses: [
      "聚合物材料学：光刻胶（正性 Novalac/Diazoquinone，负性 Poly(vinyl cinnamate)/SU-8）与 UV 光刻工艺",
      "光伏电池：CVD/PECVD/MOCVD/LPCVD 制备薄膜太阳能电池 CIGS, CGS, CIS",
      "半导体器件：PN 结、PNP/NPN 晶体管、JFET/MOSFET 器件物理与制造工艺流程",
      "半导体表征分析：SEM（SE/BSE 成像）、TEM（衍射/透射模式）、XPS、XRD 等",
    ],
  },
  {
    school: "宁波诺丁汉大学",
    degree: "材料成型及控制工程 本科",
    period: "2020/9 - 2024/6",
    courses: [
      "机械设计与制造：利用 SolidWorks 完成 3D 建模（轴驱动装置、液压阀开关等），车间实践加工与组装",
      "物理学（热力学与流体力学）：热力学第三定律、熵焓定则、伯努利方程等",
      "工程力学：杆/机械臂受力分析、材料韧性/强度/疲劳/断裂行为研究",
      "工程技术：有限元仿真分析（流体力学、散热），MATLAB 树莓派编程，遥控汽车控制",
    ],
  },
];

export const skills: Skill[] = [
  { name: "SolidWorks", level: "expert" },
  { name: "Python", level: "advanced" },
  { name: "ANSYS", level: "advanced" },
  { name: "MATLAB", level: "advanced" },
  { name: "PVD / Sputtering", level: "expert" },
  { name: "SEM / XRD / TEM", level: "expert" },
  { name: "CVD / PECVD", level: "advanced" },
  { name: "项目管理", level: "expert" },
  { name: "跨文化沟通", level: "expert" },
  { name: "质量工程", level: "advanced" },
  { name: "英语（工作语言）", level: "expert" },
  { name: "数据分析", level: "advanced" },
];

export const skillCategories = [
  {
    name: "工程软件",
    items: ["SolidWorks", "Python", "ANSYS", "MATLAB"],
  },
  {
    name: "半导体工艺",
    items: ["PVD 溅射", "CVD / PECVD", "光刻工艺", "SEM / XRD / TEM", "薄膜沉积"],
  },
  {
    name: "专业能力",
    items: ["项目管理", "质量工程", "跨文化沟通", "数据分析", "英语（工作语言）"],
  },
];
