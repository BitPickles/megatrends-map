// Global Megatrends Map - Data
// Version: v1.0

const megatrends = [
  {
    id: 1,
    title: "能源结构转型",
    titleEn: "Energy Transition",
    icon: "⚡",
    color: "#22c55e",
    definition: "全球能源体系从化石能源 → 电力化 + 清洁能源",
    drivers: [
      "光伏成本下降",
      "储能技术进步",
      "AI带来的电力需求爆发"
    ],
    direction: [
      "电力成为核心资源",
      "分布式能源系统增长"
    ],
    implications: [
      "电力价格结构变化",
      "国家能源竞争加剧"
    ],
    opportunities: [
      "新能源基础设施",
      "电力相关资产",
      "数据中心"
    ]
  },
  {
    id: 2,
    title: "算力成为核心资源",
    titleEn: "Compute Economy",
    icon: "🖥️",
    color: "#3b82f6",
    definition: "算力成为类似"石油/黄金"的基础生产资料",
    drivers: [
      "AI训练与推理需求爆炸",
      "自动化系统普及"
    ],
    direction: [
      "GPU/算力中心集中化",
      "云厂商权力增强"
    ],
    implications: [
      "AI infra > 应用层",
      "算力成本成为关键变量"
    ],
    opportunities: [
      "数据中心",
      "GPU供应链",
      "AI基础设施"
    ]
  },
  {
    id: 3,
    title: "AI Agent化",
    titleEn: "Autonomous Systems",
    icon: "🤖",
    color: "#8b5cf6",
    definition: "AI从工具 → 助手 → 独立执行体",
    drivers: [
      "大模型能力提升",
      "API/工具链成熟"
    ],
    direction: [
      "自动交易",
      "自动运营",
      "自动决策系统"
    ],
    implications: [
      "人类从执行者 → 管理者",
      "劳动力结构变化"
    ],
    opportunities: [
      "AI agent平台",
      "自动化业务系统",
      "AI+行业应用"
    ]
  },
  {
    id: 4,
    title: "组织形态重构",
    titleEn: "Organizational Shift",
    icon: "🏛️",
    color: "#f59e0b",
    definition: "公司结构从层级化 → 小型化 + 网络化",
    drivers: [
      "AI替代人力",
      "远程协作"
    ],
    direction: [
      "小团队爆发",
      "无固定员工组织"
    ],
    implications: [
      "大公司效率下降",
      "创业门槛降低"
    ],
    opportunities: [
      "一人公司",
      "AI驱动创业"
    ]
  },
  {
    id: 5,
    title: "人口结构变化",
    titleEn: "Demographic Shift",
    icon: "👥",
    color: "#ef4444",
    definition: "全球人口老龄化 + 出生率下降",
    drivers: [
      "生育率下降",
      "医疗进步"
    ],
    direction: [
      "劳动力减少",
      "老龄人口增加"
    ],
    implications: [
      "经济增长放缓",
      "社会负担增加"
    ],
    opportunities: [
      "医疗",
      "养老产业",
      "自动化替代"
    ]
  },
  {
    id: 6,
    title: "地缘政治分裂",
    titleEn: "Geopolitical Fragmentation",
    icon: "🌍",
    color: "#64748b",
    definition: "全球化 → 区域化 / 阵营化",
    drivers: [
      "中美竞争",
      "供应链安全"
    ],
    direction: [
      "技术标准分裂",
      "资本流动受限"
    ],
    implications: [
      "全球市场割裂",
      "风险增加"
    ],
    opportunities: [
      "本土化产业",
      "区域市场套利"
    ]
  },
  {
    id: 7,
    title: "生物科技革命",
    titleEn: "Biotech Revolution",
    icon: "🧬",
    color: "#06b6d4",
    definition: "生物技术成为下一代核心科技",
    drivers: [
      "基因编辑",
      "AI+生物结合"
    ],
    direction: [
      "个性化医疗",
      "延长寿命"
    ],
    implications: [
      "医疗体系重构",
      "人类寿命变化"
    ],
    opportunities: [
      "生物科技公司",
      "医疗创新"
    ]
  },
  {
    id: 8,
    title: "认知与信息重构",
    titleEn: "Information Reality Shift",
    icon: "🧠",
    color: "#ec4899",
    definition: "人类认知被算法与AI重塑",
    drivers: [
      "推荐算法",
      "AI生成内容"
    ],
    direction: [
      "信息过滤增强",
      "虚假信息增加"
    ],
    implications: [
      "共识分裂",
      "真相难以验证"
    ],
    opportunities: [
      "信息筛选工具",
      "AI内容平台"
    ]
  },
  {
    id: 9,
    title: "自动化与就业结构变化",
    titleEn: "Automation Shift",
    icon: "⚙️",
    color: "#84cc16",
    definition: "自动化取代重复劳动",
    drivers: [
      "AI",
      "机器人技术"
    ],
    direction: [
      "中低端岗位减少",
      "高端岗位增加"
    ],
    implications: [
      "收入差距扩大",
      "中产阶级收缩"
    ],
    opportunities: [
      "自动化工具",
      "高杠杆职业"
    ]
  },
  {
    id: 10,
    title: "系统不稳定性上升",
    titleEn: "System Instability",
    icon: "📉",
    color: "#f43f5e",
    definition: "复杂系统导致黑天鹅事件频发",
    drivers: [
      "全球互联",
      "杠杆系统"
    ],
    direction: [
      "高频波动",
      "非线性冲击"
    ],
    implications: [
      "风险不可预测",
      "波动性上升"
    ],
    opportunities: [
      "风险对冲策略",
      "现金储备"
    ]
  },
  {
    id: 11,
    title: "城市与空间重构",
    titleEn: "Spatial Reconfiguration",
    icon: "🏙️",
    color: "#0ea5e9",
    definition: "地理位置重要性下降但不会消失",
    drivers: [
      "远程办公",
      "数字化"
    ],
    direction: [
      "数字游民",
      "全球居住选择"
    ],
    implications: [
      "一线城市边际下降",
      "新兴区域崛起"
    ],
    opportunities: [
      "跨区域套利",
      "低成本生活模式"
    ]
  },
  {
    id: 12,
    title: "时间与注意力稀缺",
    titleEn: "Attention Economy",
    icon: "⏰",
    color: "#a855f7",
    definition: "注意力成为最稀缺资源",
    drivers: [
      "信息过载",
      "内容爆炸"
    ],
    direction: [
      "AI过滤信息",
      "内容竞争加剧"
    ],
    implications: [
      "时间价值提升",
      "决策成本上升"
    ],
    opportunities: [
      "AI助手",
      "内容筛选系统"
    ]
  }
];

// 核心逻辑链
const logicChain = [
  { from: 1, to: 2, label: "驱动" },
  { from: 2, to: 3, label: "赋能" },
  { from: 3, to: 9, label: "替代" },
  { from: 9, to: 4, label: "重塑" },
  { from: 4, to: 5, label: "影响" }
];

// 关键结论
const keyConclusions = [
  "世界不会线性发展，而是非线性跳跃",
  "不确定性将成为常态",
  "资源核心从"土地/资本"转向"算力/能源/时间"",
  "个体杠杆能力大幅提升"
];
