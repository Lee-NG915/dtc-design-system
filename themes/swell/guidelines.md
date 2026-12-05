# S'well · Sharp Glass Essentials（首页静态证据版）

- SharpBold10 / SharpMedium23 / SharpBook23 来自首页内联变量；只保留字体名与通用回退，不附带字体文件。
- 主按钮源码为 `26 26 26` + 白字，次按钮为 `2 54 255` + 白字；本地映射为 `#1A1A1A` 与 `#0236FF`，不是商品瓶身颜色。
- 按钮与 variant pill 源码半径 40px；商品卡、媒体和 popup 为 0px。输入存在 `rounded-input: 0.625rem` 与 `inputs-radius: 0px` 两组变量，本地统一 0px 属于治理选择。
- H1/H2/正文源码数值 44/34/16 被本地映射为 px，行高与响应式行为没有 computed CSS 证据。
- 44px 最小触控、48/52px 按钮、容器和 muted/subtle 中性色是治理值，不声称原站实际如此。
- 18oz Glass Original Bottle 只引用首页名称与 Pure glass. Zero plastic. 文案；PDP 429 后，价格、库存、杯盖、饮用方式、保温和防漏均为未知。
- `$30` 免运费只是首页横幅入口；保修、配送和退换政策正文未采集，不扩写条款。
- 本组不运行 Lighthouse；`not_collected / not_comparable` 与零运行是明确结论边界，不是漏跑。
