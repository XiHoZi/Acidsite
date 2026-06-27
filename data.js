export const ACID_SYSTEMS = [
  {
    id: "hcl",
    name: "盐酸体系",
    aliases: ["HCl体系", "盐酸", "Hydrochloric Acid"],
    category: "单酸",
    english: "Hydrochloric Acid System",
    components: ["盐酸", "缓蚀剂", "铁离子稳定剂"],
    use: "碳酸盐岩酸化、清洗与解堵",
    caution: "浓度、温度和缓蚀剂匹配要同步评估。",
    related: ["mud-acid", "formic-acid"]
  },
  {
    id: "hf",
    name: "氢氟酸体系",
    aliases: ["HF体系", "氟化氢酸", "Hydrofluoric Acid"],
    category: "单酸",
    english: "Hydrofluoric Acid System",
    components: ["氢氟酸", "缓蚀剂", "稳定剂"],
    use: "砂岩酸化、矿物溶蚀与近井带处理",
    caution: "与含钙矿物反应剧烈，需控制配伍和返排。",
    related: ["mud-acid", "organic-retarded"]
  },
  {
    id: "mud-acid",
    name: "盐酸-氢氟酸混酸体系",
    aliases: ["混酸", "Mud Acid", "HF-HCl体系"],
    category: "复合酸",
    english: "Mud Acid System",
    components: ["盐酸", "氢氟酸", "缓蚀剂", "稳定剂"],
    use: "砂岩酸化、黏土和硅质堵塞物处理",
    caution: "反应速率高，沉淀和二次伤害风险要重点监控。",
    related: ["hf", "hcl", "organic-retarded"]
  },
  {
    id: "sulfamic-acid",
    name: "氨基磺酸体系",
    aliases: ["Sulfamic Acid", "氨基磺酸"],
    category: "有机酸",
    english: "Sulfamic Acid System",
    components: ["氨基磺酸", "缓蚀剂", "表面活性剂"],
    use: "缓释酸化、金属清洗、低腐蚀工况",
    caution: "溶解能力较温和，适合温和清洗与精细控制。",
    related: ["formic-acid", "acetic-acid"]
  },
  {
    id: "acetic-acid",
    name: "乙酸体系",
    aliases: ["醋酸体系", "Acetic Acid"],
    category: "有机酸",
    english: "Acetic Acid System",
    components: ["乙酸", "缓蚀剂", "助溶剂"],
    use: "高温酸化、缓速反应和结垢处理",
    caution: "酸强度较弱，需结合目标岩性选择配方。",
    related: ["formic-acid", "organic-retarded"]
  },
  {
    id: "formic-acid",
    name: "甲酸体系",
    aliases: ["蚁酸体系", "Formic Acid"],
    category: "有机酸",
    english: "Formic Acid System",
    components: ["甲酸", "缓蚀剂", "稳定剂"],
    use: "高温酸化、缓蚀和低温敏工况",
    caution: "适合做轻量级高温酸，不适合强溶蚀场景单独使用。",
    related: ["acetic-acid", "hcl"]
  },
  {
    id: "organic-retarded",
    name: "有机缓速酸体系",
    aliases: ["缓速酸", "Organic Retarded Acid"],
    category: "缓速酸",
    english: "Organic Retarded Acid System",
    components: ["有机酸", "缓蚀剂", "增稠/控速组分"],
    use: "延长反应半径，改善深部酸化效果",
    caution: "需要根据温度窗口和反应时间设定投加方案。",
    related: ["mud-acid", "sulfamic-acid", "acetic-acid"]
  }
];

export const CATEGORY_ORDER = ["全部", "单酸", "复合酸", "有机酸", "缓速酸"];
