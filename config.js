/**
 * 专题页配置 - 9系新能源汽车
 * 话题纵深型专题框架示例
 */

const TOPIC_CONFIG = {
  // ========== ① 话题锚点模块 ==========
  anchor: {
    title: "9系新能源汽车",
    subtitle: "高端市场的心智争夺战",
    definition: "以'9'命名的旗舰级新能源车型，代表品牌天花板，售价30-50万元区间，是车企进军高端市场的战略武器",
    stage: "爆发期",
    stageColor: "#ff6b6b",
    lastUpdated: "2026-02-24",
    tags: ["新能源汽车", "高端市场", "品牌战略", "智能化"],
    followCount: 2847,
    seo: {
      title: "9系新能源汽车专题 - 高端市场心智争夺战",
      description: "深度解析蔚来ES9、智界V9、大众ID.ERA 9X等9系车型，探讨新能源高端市场竞争格局"
    }
  },

  // ========== ② 结构导览模块 ==========
  navigation: {
    sections: [
      { id: "phenomenon", title: "现象", level: 1 },
      { id: "causes", title: "成因", level: 1 },
      { id: "variables", title: "关键变量", level: 1 },
      { id: "timeline", title: "演化时间线", level: 1 },
      { id: "debate", title: "市场分歧", level: 1 },
      { id: "impact", title: "影响预判", level: 1 }
    ]
  },

  // ========== ③ 关键变量拆解模块 ==========
  variables: [
    {
      id: "v1",
      title: "命名稀缺性稀释",
      icon: "🏷️",
      background: "三年前只有理想L9，如今9系扎堆：小鹏X9、智己LS9、腾势N9、深蓝S09、极氪9X、蔚来ES9、智界V9...",
      data: [
        { label: "2023年", value: "1款", desc: "理想L9一枝独秀" },
        { label: "2024年", value: "5款+", desc: "X9/LS9/N9/S09等集中上市" },
        { label: "2025年", value: "10款+", desc: "9系成为旗舰标配命名" }
      ],
     分歧: "稀缺性被快速稀释，消费者心智是否会被分流？",
      judgment: "命名本身已无法支撑高端定位，必须靠产品力",
      status: "warning"
    },
    {
      id: "v2",
      title: "技术下放潮",
      icon: "⚡",
      background: "L2智驾、400kW双电机等高端配置正在快速下沉至中端车型",
      data: [
        { label: "智驾下沉", value: "15万级", desc: "高速NOA已普及至15万车型" },
        { label: "动力下放", value: "20万级", desc: "400kW双电机进入20万区间" },
        { label: "配置趋同", value: "加速", desc: "高端与中端体验差距缩小" }
      ],
     分歧: "当20万车也有高阶智驾，30万+的9系凭什么贵？",
      judgment: "智能化成为基础门槛，而非获胜保证",
      status: "danger"
    },
    {
      id: "v3",
      title: "品牌溢价能力",
      icon: "👑",
      background: "传统高端品牌靠车标获得社交认可，新能源9系需要建立新的高端认知",
      data: [
        { label: "仰望U8", value: "月销<100", desc: "从1600辆跌至不足百辆" },
        { label: "BBA降价", value: "最高30万", desc: "传统高端防线松动" },
        { label: "新认知", value: "科技+体验", desc: "从品牌+参数转向科技+感性" }
      ],
     分歧: "堆料能否替代品牌建设？新贵如何建立高端认知？",
      judgment: "必须找到'人无我有'的不可替代性",
      status: "warning"
    },
    {
      id: "v4",
      title: "唯一性护城河",
      icon: "🛡️",
      background: "高阶智驾和座舱只是基础门槛，真正的胜负手是'人无我有'的稀缺能力",
      data: [
        { label: "蔚来", value: "换电网络", desc: "3000+换电站，3分钟满电" },
        { label: "鸿蒙智行", value: "全场景互联", desc: "手机-车-家无缝流转" },
        { label: "大众", value: "德系底蕴", desc: "百年品牌+本土智能化" }
      ],
     分歧: "哪种唯一性最能打动高端消费者？",
      judgment: "具备公众价值共识的稀缺性才是核心",
      status: "success"
    }
  ],

  // ========== ④ 时间线模块 ==========
  timeline: [
    {
      date: "2023年",
      title: "理想L9一枝独秀",
      type: "产品",
      content: "9系命名首次成为旗舰代名词，月销破万证明市场接受度",
      important: true
    },
    {
      date: "2024年",
      title: "9系扎堆上市",
      type: "产品",
      content: "小鹏X9、智己LS9、腾势N9、深蓝S09等集中发布",
      important: true
    },
    {
      date: "2025年1月",
      title: "BBA大幅降价",
      type: "政策",
      content: "宝马下调30余款车型售价，最高降幅30万元，传统高端防线松动",
      important: true
    },
    {
      date: "2026年2月",
      title: "三款9系工信部亮相",
      type: "发布",
      content: "蔚来ES9、智界V9、大众ID.ERA 9X同批公示，开年即亮剑",
      important: true
    },
    {
      date: "2026年Q2",
      title: "零跑D19/D99入局",
      type: "预告",
      content: "零跑以'性价比'姿态进入9系战场，宣称重塑30万级价值标杆",
      important: false
    }
  ],

  // ========== ⑤ 数据/信号模块 ==========
  signals: [
    {
      title: "高端渗透率飙升",
      value: "30倍+",
      trend: "up",
      desc: "30-40万价格带新能源渗透率6年增长超30倍",
      level: "high"
    },
    {
      title: "9系命名通胀",
      value: "10款+",
      trend: "up",
      desc: "2025年市场已有10余款9系车型，稀缺性快速稀释",
      level: "medium"
    },
    {
      title: "仰望U8销量下滑",
      value: "<100辆",
      trend: "down",
      desc: "从月销1600辆跌至不足百辆，说明堆料≠高端认知",
      level: "high"
    }
  ],

  // ========== ⑥ 内容聚合模块 ==========
  contents: {
    categories: ["深度分析", "快讯", "数据", "访谈"],
    items: [
      {
        title: "'9系'集中登场，车企开年亮剑",
        source: "虎嗅汽车",
        date: "2026-02-24",
        category: "深度分析",
        hot: true
      },
      {
        title: "工信部第403批新车公示：蔚来ES9/智界V9/大众9X亮相",
        source: "工信部",
        date: "2026-02-20",
        category: "快讯",
        hot: false
      },
      {
        title: "华源证券：高端车市竞争要素转变",
        source: "券商研报",
        date: "2026-01-15",
        category: "数据",
        hot: false
      }
    ]
  },

  // ========== ⑦ 分歧/观点模块 ==========
  debate: {
    topic: "9系之战谁能胜出？",
    left: {
      position: "科技派",
      view: "高阶智驾、智慧座舱、无界生态是决胜关键",
      supporters: ["华为系", "新势力"],
      points: ["智能化是新能源的核心差异", "科技属性重新定义高端"]
    },
    right: {
      position: "品牌派",
      view: "不可替代的稀缺性才是高端护城河",
      supporters: ["蔚来", "传统豪华品牌"],
      points: ["人无我有的独特价值", "服务+生态构建长期壁垒"]
    }
  },

  // ========== ⑧ 订阅模块 ==========
  subscription: {
    followers: 2847,
    updatesThisWeek: 3,
    enableNotification: true
  },

  // ========== 模块开关配置 ==========
  modules: {
    anchor: { enabled: true, order: 1 },
    navigation: { enabled: true, order: 2 },
    variables: { enabled: true, order: 3 },
    timeline: { enabled: true, order: 4 },
    signals: { enabled: true, order: 5 },
    contents: { enabled: true, order: 6 },
    debate: { enabled: true, order: 7 },
    subscription: { enabled: true, order: 8 }
  }
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TOPIC_CONFIG;
}
