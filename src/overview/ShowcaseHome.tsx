import React from "react";

interface BrandCardItem {
  name: string;
  tagline: string;
  platform: string;
  priceTier: string;
  fontDisplay: string;
  fontLabel: string;
  canvasBg: string;
  inkColor: string;
  radiusLabel: string;
  swatches: string[];
  storyHref: string;
}

const BRANDS: BrandCardItem[] = [
  {
    name: "Maiden Home",
    tagline: "建筑感极简主义 · 北卡罗来纳手工工坊按单定制家具",
    platform: "Shopify Plus",
    priceTier: "$2,800 – $8,850+",
    fontDisplay: '"Maison Neue", "Helvetica Neue", Helvetica, Arial, sans-serif',
    fontLabel: "Maison Neue · 字重 400 / 600",
    canvasBg: "#F9F9F3",
    inkColor: "#111111",
    radiusLabel: "0px 锐角",
    swatches: ["#FFFFFF", "#F9F9F3", "#F0F0E1", "#A4998C", "#7A6A57", "#303B43", "#000000"],
    storyHref: "?path=/story/maiden-home-foundations--design-system-specimen",
  },
  {
    name: "Albany Park",
    tagline: "暖调现代模块化沙发 · 自有工厂 7 天出厂与公寓盒装配送",
    platform: "Shopify Plus",
    priceTier: "$1,500 – $5,400+",
    fontDisplay: '"Neue Montreal Light", "Open Sans", Helvetica, Arial, sans-serif',
    fontLabel: "Neue Montreal · Open Sans",
    canvasBg: "#F4F3EE",
    inkColor: "#2A2A2A",
    radiusLabel: "2px / 4px / 35px 圆角",
    swatches: ["#FFFFFF", "#F4F3EE", "#E2D8C7", "#A65A3A", "#A1371D", "#786554", "#2A2A2A"],
    storyHref: "?path=/story/albany-park-foundations--design-system-specimen",
  },
  {
    name: "Cowboy",
    tagline: "联网极简城市电助力 · 选车试骑与交付信息跨页接力",
    platform: "Shopify Hydrogen / Oxygen",
    priceTier: "€3,299 – €3,999（本次样本）",
    fontDisplay: '"SuisseIntl", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "SuisseIntl · 字重 400 / 500 / 600",
    canvasBg: "#F5F5F5",
    inkColor: "#1D1D1D",
    radiusLabel: "8px / 胶囊 / Checkout 12px",
    swatches: ["#F5F5F5", "#FFFFFF", "#EBEAE7", "#737373", "#1D1D1D"],
    storyHref: "?path=/story/cowboy-foundations--design-system-specimen",
  },
  {
    name: "TENWAYS",
    tagline: "城市参数与多渠道服务 · 主商品优先的赠品分组抽象",
    platform: "Shopify Theme",
    priceTier: "$1,599 – $1,899（US 促销样本）",
    fontDisplay: '"Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "Plus Jakarta Sans · 字重 400–800",
    canvasBg: "#FFFFFF",
    inkColor: "#15182A",
    radiusLabel: "24px CTA / Checkout 12px",
    swatches: ["#FFFFFF", "#F4F8FC", "#3377FF", "#15182A", "#000000"],
    storyHref: "?path=/story/tenways-foundations--design-system-specimen",
  },
  {
    name: "Nothing",
    tagline: "工业点阵极客消费电子 · 浅灰货架与暗黑旗舰 PDP 双舞台",
    platform: "Shopify Hydrogen / Oxygen",
    priceTier: "$399（Headphone (1) Pro）",
    fontDisplay: '"Space Grotesk", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "NType82 + Ndot（治理版开源回退）",
    canvasBg: "#F4F4F4",
    inkColor: "#040404",
    radiusLabel: "4px / 6px 工业微圆角",
    swatches: ["#FFFFFF", "#F4F4F4", "#FFC700", "#595A5A", "#181818", "#040404"],
    storyHref: "?path=/story/nothing-foundations--design-system-specimen",
  },
  {
    name: "Bang & Olufsen",
    tagline: "丹麦百年声学静奢 · 单字族暖象牙画廊与 40px 胶囊几何",
    platform: "自研 Next.js",
    priceTier: "From $2,200（Beoplay H100）",
    fontDisplay: '"BeoSupreme", "Lexend Deca", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "BeoSupreme / Lexend Deca · 字重 400 / 500",
    canvasBg: "#FCFAEE",
    inkColor: "#191817",
    radiusLabel: "40px 胶囊 / 50% 色卡",
    swatches: ["#FCFAEE", "#FFFFFF", "#ACA69F", "#555555", "#26333F", "#191817"],
    storyHref: "?path=/story/bang-olufsen-foundations--design-system-specimen",
  },
  {
    name: "Away",
    tagline: "编辑式现代旅行 · Lyon 衬线主张与 Graphik 胶囊购物控件",
    platform: "Shopify Theme",
    priceTier: "$275（The Carry-On 快照）",
    fontDisplay: '"Lyon Display", Georgia, serif',
    fontLabel: "Lyon Display · Graphik · Replica Mono",
    canvasBg: "#F2F0EF",
    inkColor: "#111111",
    radiusLabel: "80px 胶囊 / 圆形色卡",
    swatches: ["#FFFFFF", "#F2F0EF", "#721D34", "#D31B3B", "#5C5C5C", "#111111"],
    storyHref: "?path=/story/away-foundations--design-system-specimen",
  },
  {
    name: "Monos",
    tagline: "克制旅行器材目录 · 型号、颜色与功能比较进入购买路径",
    platform: "Shopify Theme",
    priceTier: "$234（Carry-On 促销快照）",
    fontDisplay: '"Cabin", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "Cabin · Vollkorn",
    canvasBg: "#F9F5F0",
    inkColor: "#4D4D4D",
    radiusLabel: "0px 直角 / 2px 输入框",
    swatches: ["#FFFFFF", "#F7F7F7", "#F9F5F0", "#ECF5F7", "#C7B9AD", "#4D4D4D"],
    storyHref: "?path=/story/monos-foundations--design-system-specimen",
  },
  {
    name: "Tonal",
    tagline: "力量服务化 · 配件、会员、安装与交付成本的跨页接力",
    platform: "Shopify",
    priceTier: "Tonal 2 $3,095 + Essentials $495",
    fontDisplay: '"GT Extended", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "GT Extended · GT America",
    canvasBg: "#FFFFFF",
    inkColor: "#1C1C1A",
    radiusLabel: "10px / 12px / 胶囊",
    swatches: ["#FFFFFF", "#F8F0E6", "#80FFBA", "#353534", "#1C1C1A"],
    storyHref: "?path=/story/tonal-foundations--design-system-specimen",
  },
  {
    name: "Speediance",
    tagline: "模块力量 · 套餐、Care、赠品与大件配送边界",
    platform: "Shopify",
    priceTier: "GM3 Core $3,489（US 快照）",
    fontDisplay: '"Helvetica Now Var", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "Helvetica Now Var · 可变字族",
    canvasBg: "#FFFFFF",
    inkColor: "#0E0F12",
    radiusLabel: "20px / 50px / 100px",
    swatches: ["#FFFFFF", "#F9F7F4", "#60B3F9", "#F35B3D", "#0E0F12"],
    storyHref: "?path=/story/speediance-foundations--design-system-specimen",
  },
  {
    name: "Byredo",
    tagline: "黑白极简香氛 · 容量、先试装与退货限制进入购买路径",
    platform: "Official US storefront",
    priceTier: "Mojave Ghost EDP 50ml · US$235",
    fontDisplay: '"byredoSans", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "byredoSans · 开源回退 Helvetica Neue / Arial",
    canvasBg: "#F5F5F5",
    inkColor: "#000000",
    radiusLabel: "0px 直角 / 44px CTA",
    swatches: ["#FFFFFF", "#F5F5F5", "#C8C8C8", "#5C5C5C", "#000000"],
    storyHref: "?path=/story/byredo-foundations--design-system-specimen",
  },
  {
    name: "Diptyque",
    tagline: "编辑式香氛 · 香调透明、SKU 与试用服务可追踪",
    platform: "Shopify Theme",
    priceTier: "Eau Rose EDP 75ml · US$260",
    fontDisplay: '"Diptyque Saint Germain", Georgia, serif',
    fontLabel: "Apercu Pro · Diptyque Saint Germain",
    canvasBg: "#F8F8F8",
    inkColor: "#24354F",
    radiusLabel: "0px 直角 / 48px CTA",
    swatches: ["#FFFFFF", "#F8F8F8", "#24354F", "#4D4D4D", "#000000"],
    storyHref: "?path=/story/diptyque-foundations--design-system-specimen",
  },
  {
    name: "Brooklinen",
    tagline: "清爽棉质床品 · Toledo 编辑标题与高密度规格组件",
    platform: "Shopify Theme",
    priceTier: "Queen Core $199 → $149.25（快照）",
    fontDisplay: '"ToledoTS-Bold", Georgia, serif',
    fontLabel: "ToledoTS-Bold · BrandonTextWeb",
    canvasBg: "#FDFAF8",
    inkColor: "#283455",
    radiusLabel: "20px 圆角 / 56px CTA",
    swatches: ["#FDFAF8", "#F9F3ED", "#283455", "#A30200", "#6E6E6E"],
    storyHref: "?path=/story/brooklinen-foundations--design-system-specimen",
  },
  {
    name: "Parachute",
    tagline: "安静居家编辑风 · Canela 大字影像与低干扰选购",
    platform: "Shopify Theme",
    priceTier: "Queen Percale $269（快照）",
    fontDisplay: '"Canela", Georgia, serif',
    fontLabel: "Canela · Suisse Intl",
    canvasBg: "#F1EEE9",
    inkColor: "#353331",
    radiusLabel: "4px 控件 / 44px CTA",
    swatches: ["#FFFFFF", "#F1EEE9", "#353331", "#696663", "#D8D4CE"],
    storyHref: "?path=/story/parachute-foundations--design-system-specimen",
  },
  {
    name: "Fellow",
    tagline: "精密咖啡仪式 · 冲煮选择、规格与缺货通知同屏",
    platform: "Shopify Theme",
    priceTier: "Opus 2 $199.95 · 缺货样本",
    fontDisplay: '"Fellow Solar", Georgia, serif',
    fontLabel: "Fellow Solar · Sohne",
    canvasBg: "#F5F5F5",
    inkColor: "#1E1E1F",
    radiusLabel: "1000px 胶囊 / 44px+ 控件",
    swatches: ["#FFFFFF", "#F5F5F5", "#F6EDE0", "#8A110D", "#1E1E1F"],
    storyHref: "?path=/story/fellow-foundations--design-system-specimen",
  },
  {
    name: "Baratza",
    tagline: "可维修咖啡工具 · 研磨调节、变体库存与政策可追踪",
    platform: "Salesforce Commerce",
    priceTier: "Encore ESP White $159.96（促销快照）",
    fontDisplay: '"Graphik Compact", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "Graphik Compact Light / Regular / Semibold",
    canvasBg: "#F8F4F0",
    inkColor: "#0A0A0A",
    radiusLabel: "48px 胶囊 / 4px 输入",
    swatches: ["#FFFFFF", "#F8F4F0", "#493D3F", "#CA0813", "#0A0A0A"],
    storyHref: "?path=/story/baratza-foundations--design-system-specimen",
  },
  {
    name: "Wild One",
    tagline: "彩色宠物出行 · 尺码、变体与护理决策",
    platform: "Shopify Theme",
    priceTier: "Oxford / Standard $48 → $38.40（快照）",
    fontDisplay: '"Roboto Serif", Georgia, serif',
    fontLabel: "Modern Era · Roboto Serif",
    canvasBg: "#E7E5FF",
    inkColor: "#000000",
    radiusLabel: "30px 胶囊 / 44px+ 触控",
    swatches: ["#FFFFFF", "#E7E5FF", "#B8D6FF", "#D1CA7C", "#000000"],
    storyHref: "?path=/story/wild-one-foundations--design-system-specimen",
  },
  {
    name: "Fable Pets",
    tagline: "温和功能宠物风 · 用宠物属性和尺寸问答辅助选择",
    platform: "Shopify Theme",
    priceTier: "Signature Leash Blush / M $49（快照）",
    fontDisplay: '"Gelica", Georgia, serif',
    fontLabel: "Gelica · Moderat",
    canvasBg: "#F7F7F7",
    inkColor: "#030E28",
    radiusLabel: "4px 控件 / 44px+ 触控",
    swatches: ["#FEFDFD", "#B0C7FA", "#C9FD5B", "#F6D7C7", "#030E28"],
    storyHref: "?path=/story/fable-pets-foundations--design-system-specimen",
  },
  {
    name: "Warby Parker",
    tagline: "蓝图光学 · 官方静态 Token 与索引证据治理版",
    platform: "Official US storefront · limited access",
    priceTier: "Percey · Starting at $95（官方索引）",
    fontDisplay: '"ABC Social", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "ABC Social · Ivory LL（开放回退）",
    canvasBg: "#FAF8F5",
    inkColor: "#041540",
    radiusLabel: "100px 胶囊 / 12px 卡片",
    swatches: ["#FFFFFF", "#FAF8F5", "#00A2E1", "#1050D0", "#041540"],
    storyHref: "?path=/story/warby-parker-foundations--design-system-specimen",
  },
  {
    name: "Ace & Tate",
    tagline: "电光配镜零售 · 尺寸、镜片分档与配置路径",
    platform: "Next.js · styled-components · Contentful",
    priceTier: "Jude Medium · From €145 incl. prescription",
    fontDisplay: '"AmperSans", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "AmperSans · 开放回退",
    canvasBg: "#F6F6F4",
    inkColor: "#000000",
    radiusLabel: "9999px 胶囊 / 48px CTA",
    swatches: ["#FFFFFF", "#F6F6F4", "#2F26DD", "#525252", "#000000"],
    storyHref: "?path=/story/ace-and-tate-foundations--design-system-specimen",
  },
  {
    name: "Owala",
    tagline: "彩色饮水与定制 · 区域受限实测与触控治理",
    platform: "Homepage / PLP · C 级",
    priceTier: "PLP $24–$39.99 样本；PDP 区域不可用",
    fontDisplay: '"Radomir-Tinkov-Gilroy-Regular", Arial, sans-serif',
    fontLabel: "Gilroy · 区域受限实测",
    canvasBg: "#FFFFFF",
    inkColor: "#4B4C4E",
    radiusLabel: "胶囊 / 44px+ 治理",
    swatches: ["#FFFFFF", "#E7E7E7", "#855763", "#293A8F", "#4B4C4E"],
    storyHref: "?path=/story/owala-foundations--design-system-specimen",
  },
  {
    name: "S'well",
    tagline: "Sharp 玻璃极简 · 首页静态证据与访问边界",
    platform: "Static homepage · C 级",
    priceTier: "Original 18oz 价格未采集 · PDP 429",
    fontDisplay: '"SharpBook23", "Helvetica Neue", Arial, sans-serif',
    fontLabel: "SharpBold10 / SharpMedium23 / SharpBook23",
    canvasBg: "#FFFFFF",
    inkColor: "#000000",
    radiusLabel: "40px 胶囊 · 静态 token",
    swatches: ["#FFFFFF", "#F5F5F5", "#1A1A1A", "#0236FF", "#000000"],
    storyHref: "?path=/story/swell-foundations--design-system-specimen",
  },
  {
    name: "Material Kitchen",
    tagline: "材料编辑感厨房工具 · 单刀规格与跨市场证据边界",
    platform: "Shopify / Okendo · C 级",
    priceTier: 'The 8" Knife Cool Neutral $105',
    fontDisplay: '"Teodor", Georgia, serif',
    fontLabel: "Rom / Teodor",
    canvasBg: "#FDFCEE",
    inkColor: "#1D322D",
    radiusLabel: "0px 直角 · 60px 高按钮",
    swatches: ["#FDFCEE", "#F9E9C8", "#CBCAC0", "#E2D3C4", "#1D322D"],
    storyHref: "?path=/story/material-kitchen-foundations--design-system-specimen",
  },
  {
    name: "Misen",
    tagline: "直接规格驱动电商 · 指定变体、促销与质保分层",
    platform: "Shopify / Okendo · C 级 JPY",
    priceTier: '8" ACUTO440 Blue ¥15,225（促销快照）',
    fontDisplay: '"polymath-display", Arial, sans-serif',
    fontLabel: "polymath / polymath-display",
    canvasBg: "#FFFFFF",
    inkColor: "#000000",
    radiusLabel: "2px 控件 · 52px 高按钮",
    swatches: ["#FFFFFF", "#1585EE", "#2E5283", "#D82327", "#000000"],
    storyHref: "?path=/story/misen-foundations--design-system-specimen",
  },
  {
    name: "Grown Alchemist",
    tagline: "植物科技编辑护肤 · 订阅价差与成分叙事",
    platform: "US storefront · B 级",
    priceTier: "200ml · $38 / 订阅 $32.30",
    fontDisplay: '"EuropaGroSHOP-MedCon", Helvetica, Arial, sans-serif',
    fontLabel: "EuropaGroSHOP · ArialNarrow",
    canvasBg: "#FFFFFF",
    inkColor: "#000000",
    radiusLabel: "4px 控件 / 8px 输入",
    swatches: ["#FFFFFF", "#F9F9F9", "#D3D4D6", "#7E7B79", "#000000"],
    storyHref: "?path=/story/grown-alchemist-foundations--design-system-specimen",
  },
  {
    name: "Dermalogica",
    tagline: "专业护肤教育零售 · 同价订阅权益与移动遮挡",
    platform: "US storefront · B 级",
    priceTier: "250ml · $49 / 订阅同价",
    fontDisplay: '"helvetica-lt-pro", Helvetica, Arial, sans-serif',
    fontLabel: "helvetica-lt-pro · 300 / 700",
    canvasBg: "#FFFFFF",
    inkColor: "#5B6670",
    radiusLabel: "2px 按钮 / 0px 输入",
    swatches: ["#FFFFFF", "#F1F2F3", "#5D94D6", "#505862", "#454D54"],
    storyHref: "?path=/story/dermalogica-foundations--design-system-specimen",
  },
  {
    name: "OLAPLEX",
    tagline: "专业修护科技护发 · 100mL、订阅与 3 分钟洗前",
    platform: "US storefront · B 级",
    priceTier: "100mL · $34 / 订阅 $30.60",
    fontDisplay: '"ABC Diatype", Helvetica, Arial, sans-serif',
    fontLabel: "ABC Diatype · Semi-Mono",
    canvasBg: "#FFFFFF",
    inkColor: "#000000",
    radiusLabel: "60px 规格 pill / 黑 CTA",
    swatches: ["#FFFFFF", "#F5F5F5", "#D91920", "#222222", "#000000"],
    storyHref: "?path=/story/olaplex-foundations--design-system-specimen",
  },
  {
    name: "K18",
    tagline: "分子科技修护护发 · 4 分钟免洗与弹窗摩擦",
    platform: "US storefront · B 级",
    priceTier: "50mL · $75 / 订阅 $67.50",
    fontDisplay: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    fontLabel: "Helvetica Neue · 直角购买控件",
    canvasBg: "#FFFFFF",
    inkColor: "#000000",
    radiusLabel: "0px CTA / 高饱和商品媒体",
    swatches: ["#FFFFFF", "#F5F4F0", "#D9EA00", "#655DC6", "#000000"],
    storyHref: "?path=/story/k18-foundations--design-system-specimen",
  },
  {
    name: "LEUCHTTURM1917",
    tagline: "手写归档工具 · 页数、纸张与固定 SKU 透明",
    platform: "EU-facing storefront · C 级",
    priceTier: "Medium A5 · EUR 24.50 incl. VAT",
    fontDisplay: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    fontLabel: "Helvetica Regular · Neue Bold",
    canvasBg: "#FFFFFF",
    inkColor: "#000000",
    radiusLabel: "5px 控件 / 50px CTA",
    swatches: ["#FFFFFF", "#F2E8CF", "#C9A768", "#666D6E", "#393D3F"],
    storyHref: "?path=/story/leuchtturm1917-foundations--design-system-specimen",
  },
  {
    name: "Moleskine",
    tagline: "编辑创意笔记本 · 变体矩阵、会员与性能波动",
    platform: "US storefront · C 级",
    priceTier: "Large Dotted Sapphire · $26",
    fontDisplay: '"Brandon Grotesque", Helvetica, sans-serif',
    fontLabel: "Brandon Grotesque · 暖白与橙色",
    canvasBg: "#FFFCF8",
    inkColor: "#211D1D",
    radiusLabel: "4px CTA / 30px 选项",
    swatches: ["#FFFCF8", "#F5EEDC", "#FB663A", "#2B4B7A", "#211D1D"],
    storyHref: "?path=/story/moleskine-foundations--design-system-specimen",
  },
];

const FUNNEL_PILLARS = [
  { key: "01", name: "首页 Homepage", desc: "导航顶栏 · 促销公告栏 · 首屏交互" },
  { key: "02", name: "列表页 PLP", desc: "筛选折叠 · 排序控件 · 商品卡片" },
  { key: "03", name: "商品详情页 PDP", desc: "面料色卡 · 加购决策区 · 规格手风琴" },
  { key: "04", name: "购物车 Cart", desc: "侧滑抽屉 · 免邮进度条 · 数量步进器" },
  { key: "05", name: "结账页 Checkout", desc: "步骤导航 · 表单校验与错误提示" },
  { key: "06", name: "账户页 Account", desc: "OAuth 邮箱登录 · 订单进度卡片" },
];

export const ShowcaseHome: React.FC = () => (
  <div
    className="ds-showcase-home"
    style={{
      width: "100%",
      minWidth: 0,
      maxWidth: 1080,
      margin: "0 auto",
      padding: "20px 8px 40px",
      color: "#1F1F1F",
      fontFamily:
        '"PingFang SC", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
    }}
  >
  <style>{`
    .ds-showcase-home, .ds-showcase-home * { min-width: 0; }
    @media (max-width: 720px) {
      .ds-showcase-home .ds-showcase-hero { padding: 28px 24px !important; }
      .ds-showcase-home .ds-showcase-brand-grid { grid-template-columns: minmax(0, 1fr) !important; }
      .ds-showcase-home .ds-showcase-section-heading { flex-wrap: wrap; gap: 8px; }
      .ds-showcase-home .ds-showcase-card { overflow-wrap: anywhere; }
    }
  `}</style>
    {/* Hero Banner */}
    <section
      className="ds-showcase-hero"
      style={{
        background: "#28301C",
        color: "#FAF7EF",
        borderRadius: 16,
        padding: "40px 44px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "flex-end",
        gap: 24,
        boxShadow: "0 18px 40px rgba(40, 48, 28, 0.14)",
      }}
    >
      <div style={{ maxWidth: 620 }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#C8D0B0",
            fontWeight: 600,
          }}
        >
          出海独立站设计系统档案馆 · BY COLOR
        </div>
        <h1
          style={{
            margin: "12px 0 0",
            fontSize: 36,
            lineHeight: 1.18,
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "#FAF7EF",
          }}
        >
          DTC 设计系统博物馆
        </h1>
        <p
          style={{
            margin: "14px 0 0",
            fontSize: 15,
            lineHeight: 1.65,
            color: "#DCE2CE",
          }}
        >
          从真实海外高客单 DTC 独立站抽离出的可视化、可交互设计系统画廊，严格按品牌分目录归档。
        </p>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        {[
          { num: String(BRANDS.length).padStart(2, "0"), label: "已收录品牌" },
          { num: "06", label: "电商漏斗页" },
          { num: "06", label: "基础组件" },
        ].map((stat) => (
          <div key={stat.label} style={{ borderLeft: "1px solid rgba(250,247,239,0.2)", paddingLeft: 16 }}>
            <div
              style={{
                fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                fontSize: 26,
                fontWeight: 600,
                color: "#FAF7EF",
                lineHeight: 1,
              }}
            >
              {stat.num}
            </div>
            <div style={{ fontSize: 11.5, color: "#C8D0B0", marginTop: 6 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Showcase Brand Cards */}
    <section style={{ marginTop: 36 }}>
      <div
        className="ds-showcase-section-heading"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 18,
        }}
      >
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em" }}>
          已收录品牌设计系统
        </h2>
        <span style={{ fontSize: 12.5, color: "#666258" }}>
          点击左侧目录切换查看各品牌的「品牌档案」「基础规范」「基础组件」与「电商漏斗页」
        </span>
      </div>

      <div
        className="ds-showcase-brand-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
          gap: 24,
        }}
      >
        {BRANDS.map((b) => (
          <div
            key={b.name}
            className="ds-showcase-card"
            style={{
              background: "#FFFFFF",
              borderRadius: 14,
              border: "1px solid #E5DFD1",
              overflow: "hidden",
              boxShadow: "0 10px 28px rgba(31, 31, 31, 0.05)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Visual Specimen Cover */}
            <div
              style={{
                background: b.canvasBg,
                padding: "28px 28px 22px",
                borderBottom: "1px solid #ECE7DA",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div
                  style={{
                    fontFamily: b.fontDisplay,
                    fontSize: 64,
                    lineHeight: 0.95,
                    fontWeight: 400,
                    color: b.inkColor,
                    letterSpacing: "-0.03em",
                  }}
                >
                  Aa
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "#FFFFFF",
                      border: "1px solid #E2DCCE",
                      color: "#363C26",
                    }}
                  >
                    {b.platform}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: 999,
                      background: "#FFFFFF",
                      border: "1px solid #E2DCCE",
                      color: "#5D5B53",
                    }}
                  >
                    {b.radiusLabel}
                  </span>
                </div>
              </div>

              {/* Clean Color Strip */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${b.swatches.length}, 1fr)`,
                  height: 36,
                  borderRadius: 8,
                  overflow: "hidden",
                  border: "1px solid rgba(0,0,0,0.08)",
                }}
              >
                {b.swatches.map((hex) => (
                  <div key={hex} style={{ background: hex }} title={hex} />
                ))}
              </div>
            </div>

            {/* Card Meta */}
            <div style={{ padding: "22px 26px 24px", display: "grid", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>{b.name}</h3>
                <span
                  style={{
                    fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                    fontSize: 12,
                    color: "#495133",
                    fontWeight: 600,
                  }}
                >
                  {b.priceTier}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "#5D5B53" }}>
                {b.tagline}
              </p>
              <div
                style={{
                  marginTop: 8,
                  paddingTop: 12,
                  borderTop: "1px solid #F0ECE0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: 12,
                  color: "#6B685E",
                }}
              >
                <span>{b.fontLabel}</span>
                <span style={{ color: "#495133", fontWeight: 600 }}>
                  基础规范 · 6 大组件 · 6 类漏斗页 →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* 6 Funnel Architecture Strip */}
    <section style={{ marginTop: 36 }}>
      <h2 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 600, color: "#363C26" }}>
        抽样范围 · 6 大核心电商漏斗页面
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))",
          gap: 12,
        }}
      >
        {FUNNEL_PILLARS.map((p) => (
          <div
            key={p.key}
            style={{
              background: "#FFFFFF",
              border: "1px solid #E5DFD1",
              borderRadius: 10,
              padding: "14px 16px",
            }}
          >
            <div
              style={{
                fontFamily: '"SF Mono", ui-monospace, Menlo, monospace',
                fontSize: 11,
                color: "#495133",
                fontWeight: 600,
              }}
            >
              {p.key}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{p.name}</div>
            <div style={{ fontSize: 11.5, color: "#6B685E", marginTop: 4, lineHeight: 1.4 }}>
              {p.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);
