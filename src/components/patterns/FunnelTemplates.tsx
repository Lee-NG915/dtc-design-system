import React, { useState } from "react";
import {
  Accordion,
  Badge,
  Button,
  Input,
  QuantityStepper,
  SwatchSelector,
  type SwatchOption,
} from "../primitives";

export interface BrandFunnelData {
  brandName: string;
  announcement: string;
  navItems: string[];
  currencySymbol?: string;
  menuGroups?: Array<{ title: string; items: string[] }>;
  plp?: {
    breadcrumb: string;
    searchLabel: string;
    searchPlaceholder: string;
    filters: Array<{ id: string; title: string; content: string }>;
    collectionTitle: string;
    swatchLabel: string;
  };
  defaultTransparentHeader?: boolean;
  products: Array<{
    id: string;
    name: string;
    price: string;
    unitPrice: number;
    tag: string;
    leadTime: string;
    swatches: SwatchOption[];
  }>;
  pdpSpecs: {
    title: string;
    badgePrimary: string;
    badgeSecondary: string;
    basePrices?: Record<"80\"" | "90\"" | "100\"", number>;
    variants?: Array<{ id: string; label: string; unitPrice: number }>;
    defaultVariantId?: string;
    defaultSwatchId?: string;
    variantLabel?: string;
    swatchLabel?: string;
    secondaryCtaLabel?: string;
    installmentText?: string;
    showInstallment?: boolean;
    primaryCtaMode?: "add-to-cart" | "notify";
    primaryCtaLabel?: string;
    craftTitle?: string;
    swatches: SwatchOption[];
    craftCopy: string;
    deliveryCopy: string;
  };
  cart: {
    itemName: string;
    itemVariant: string;
    unitPrice: number;
    freeThreshold: number;
    thresholdCopy: string;
    supportBtnLabel: string;
    showProgress?: boolean;
    notice?: string;
    includedTitle?: string;
    includedItems?: string[];
  };
  checkout?: {
    postalHelperText?: string;
  };
  account: {
    orderNumber: string;
    orderStatus: string;
    itemTitle: string;
    orderNote: string;
    secondaryActionLabel?: string;
  };
}

const DEFAULT_MENU_GROUPS = [
  { title: "沙发品类", items: ["标准沙发", "组合沙发", "模块化座椅"] },
  { title: "材质与小样", items: ["免费申领面料小样", "防污科技面料", "实木框架工艺说明"] },
  { title: "客户服务", items: ["配送与退换政策", "设计师 Trade 计划", "订单物流查询"] },
];

const DEFAULT_PLP = {
  breadcrumb: "首页 / 客厅 / 沙发系列",
  searchLabel: "筛选款式",
  searchPlaceholder: "搜索沙发型号...",
  filters: [
    { id: "width", title: "宽度与组合", content: '75"–85" · 86"–95" · L 型模块化组合' },
    { id: "fabric", title: "面料与色卡", content: "Performance Linen · Bouclé · Performance Velvet · 头层牛皮" },
  ],
  collectionTitle: "沙发系列",
  swatchLabel: "可选面料",
};

export const FunnelHomepageHeader: React.FC<{
  data: BrandFunnelData;
  transparentOverlay?: boolean;
  showAnnouncement?: boolean;
}> = ({
  data,
  transparentOverlay = data.defaultTransparentHeader ?? false,
  showAnnouncement = true,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div>
      {showAnnouncement && (
        <div
          style={{
            height: "var(--ds-announcement-height)",
            background: "var(--ds-bg-promo)",
            color: "var(--ds-text-promo, var(--ds-text-primary))",
            fontSize: 12,
            letterSpacing: "0.06em",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 16px",
            borderBottom: "1px solid var(--ds-border-subtle)",
          }}
        >
          {data.announcement}
        </div>
      )}

      <header
        style={{
          height: "var(--ds-header-height)",
          background: transparentOverlay
            ? "linear-gradient(90deg, #3D352B 0%, #D9C4AA 50%, #79624B 100%)"
            : "var(--ds-bg-canvas)",
          color: transparentOverlay ? "#FFFFFF" : "var(--ds-text-primary)",
          borderBottom: transparentOverlay
            ? "none"
            : "1px solid var(--ds-border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 28px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <Button
            variant="ghost"
            size="sm"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((v) => !v)}
            style={{ color: "inherit" }}
          >
            {drawerOpen ? "关闭" : "菜单"}
          </Button>
          <strong
            style={{
              fontFamily: "var(--ds-font-display)",
              fontSize: 18,
              letterSpacing: "0.1em",
            }}
          >
            {data.brandName.toUpperCase()}
          </strong>
        </div>

        <nav
          aria-label={`${data.brandName} 主导航`}
          style={{ display: "flex", gap: 22 }}
        >
          {data.navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={(e) => e.preventDefault()}
              style={{ color: "inherit", textDecoration: "none", fontSize: 13.5 }}
            >
              {item}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", gap: 10 }}>
          <Button variant="ghost" size="sm" style={{ color: "inherit" }}>
            账户
          </Button>
          <Button
            variant={transparentOverlay ? "underline" : "outline"}
            size="sm"
            style={transparentOverlay ? { color: "#FFFFFF" } : undefined}
          >
            购物袋 (1)
          </Button>
        </div>
      </header>

      {drawerOpen && (
        <div
          style={{
            padding: "20px 28px",
            background: "var(--ds-bg-subtle)",
            borderBottom: "1px solid var(--ds-border-default)",
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(140px, 1fr))",
            gap: 16,
            fontSize: 13.5,
          }}
        >
          {(data.menuGroups ?? DEFAULT_MENU_GROUPS).map((group) => (
            <div key={group.title}>
              <div style={{ fontSize: 11, color: "var(--ds-text-muted)", marginBottom: 8 }}>
                {group.title}
              </div>
              <div style={{ display: "grid", gap: 6 }}>
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const FunnelCollectionPLP: React.FC<{ data: BrandFunnelData }> = ({
  data,
}) => {
  const plp = data.plp ?? DEFAULT_PLP;
  const [search, setSearch] = useState("");
  const [activeSwatches, setActiveSwatches] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        data.products.map((p) => [p.id, p.swatches[0]?.id || ""]),
      ),
  );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "240px 1fr",
        gap: 28,
        alignItems: "start",
      }}
    >
      <aside style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontSize: 12, color: "var(--ds-text-muted)" }}>
          {plp.breadcrumb}
        </div>
        <Input
          label={plp.searchLabel}
          placeholder={plp.searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Accordion
          allowMultiple
          items={plp.filters.map((filter) => ({ ...filter, defaultOpen: true }))}
        />
      </aside>

      <section>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: 14,
            marginBottom: 18,
            borderBottom: "1px solid var(--ds-border-subtle)",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--ds-font-display)",
              fontSize: 22,
              fontWeight: 400,
            }}
          >
            {data.brandName} · {plp.collectionTitle}（{data.products.length}）
          </h2>
          <Button variant="outline" size="sm">
            排序：推荐 ▾
          </Button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 20,
          }}
        >
          {data.products
            .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
            .map((p) => (
              <article className="ds-card" key={p.id}>
                <div
                  style={{
                    height: 185,
                    background: "var(--ds-bg-subtle)",
                    padding: 14,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Badge tone={p.tag.includes("折") || p.tag.includes("Off") ? "sale" : "neutral"}>
                    {p.tag}
                  </Badge>
                  <span style={{ fontSize: 11, color: "var(--ds-text-muted)" }}>
                    {p.leadTime}
                  </span>
                </div>
                <div style={{ padding: 16, display: "grid", gap: 12 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                    }}
                  >
                    <strong style={{ fontSize: 16 }}>{p.name}</strong>
                    <span
                      style={{
                        fontFamily: "var(--ds-font-mono)",
                        fontSize: 14,
                      }}
                    >
                      {p.price}
                    </span>
                  </div>
                  <SwatchSelector
                    label={plp.swatchLabel}
                    options={p.swatches}
                    value={activeSwatches[p.id]}
                    onChange={(val) =>
                      setActiveSwatches((prev) => ({ ...prev, [p.id]: val }))
                    }
                  />
                  <Button variant="underline" size="sm">
                    查看详情 →
                  </Button>
                </div>
              </article>
            ))}
        </div>
      </section>
    </div>
  );
};

export const FunnelProductPDP: React.FC<{ data: BrandFunnelData }> = ({
  data,
}) => {
  const { pdpSpecs } = data;
  const variants = pdpSpecs.variants ?? [
    { id: '80"', label: '80"', unitPrice: pdpSpecs.basePrices!['80"'] },
    { id: '90"', label: '90"', unitPrice: pdpSpecs.basePrices!['90"'] },
    { id: '100"', label: '100"', unitPrice: pdpSpecs.basePrices!['100"'] },
  ];
  const [swatch, setSwatch] = useState(pdpSpecs.defaultSwatchId ?? pdpSpecs.swatches[0].id);
  const [variantId, setVariantId] = useState(
    pdpSpecs.defaultVariantId ?? variants[1]?.id ?? variants[0].id,
  );
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const unitPrice = (variants.find((variant) => variant.id === variantId) ?? variants[0]).unitPrice;
  const currencySymbol = data.currencySymbol ?? "$";
  const isNotify = pdpSpecs.primaryCtaMode === "notify";

  return (
    <div style={{ width: "100%", minWidth: 0, maxWidth: 460, display: "grid", gap: 18 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
        <Badge tone={pdpSpecs.badgePrimary.includes("折") || pdpSpecs.badgePrimary.includes("Off") ? "sale" : "neutral"}>
          {pdpSpecs.badgePrimary}
        </Badge>
        <Badge tone="inverse">{pdpSpecs.badgeSecondary}</Badge>
      </div>

      <div>
        <h1
          style={{
            margin: 0,
            fontFamily: "var(--ds-font-display)",
            fontSize: 28,
            fontWeight: 400,
          }}
        >
          {pdpSpecs.title}
        </h1>
        <div
          style={{
            marginTop: 6,
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            alignItems: "baseline",
          }}
        >
          <strong style={{ fontSize: 20, fontFamily: "var(--ds-font-mono)" }}>
            {currencySymbol}{(unitPrice * qty).toLocaleString()}
          </strong>
          {pdpSpecs.installmentText ? (
            <span style={{ fontSize: 13, color: "var(--ds-text-muted)" }}>
              {pdpSpecs.installmentText}
            </span>
          ) : pdpSpecs.showInstallment !== false ? (
            <span style={{ fontSize: 13, color: "var(--ds-text-muted)" }}>
              或 12 期 0 息分期，约 {currencySymbol}{Math.round((unitPrice * qty) / 12)}/月
            </span>
          ) : null}
        </div>
      </div>

      <SwatchSelector
        label={pdpSpecs.swatchLabel ?? "面料材质"}
        options={pdpSpecs.swatches}
        value={swatch}
        onChange={setSwatch}
      />

      <div style={{ display: "grid", gap: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>
          {pdpSpecs.variantLabel ?? "尺寸宽度"}：
          {variants.find((variant) => variant.id === variantId)?.label}
        </span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {variants.map((variant) => (
            <Button
              key={variant.id}
              variant={variantId === variant.id ? "solid" : "outline"}
              size="sm"
              onClick={() => setVariantId(variant.id)}
            >
              {variant.label}
            </Button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        {!isNotify && <QuantityStepper value={qty} onChange={setQty} />}
        <Button
          variant="solid"
          size="lg"
          fullWidth
          style={{ flex: "1 1 220px", minWidth: 0 }}
          onClick={() => {
            setAdded(true);
            setTimeout(() => setAdded(false), 1800);
          }}
        >
          {added
            ? isNotify ? "已选择到货通知 ✓" : "已加入购物袋 ✓"
            : isNotify ? (pdpSpecs.primaryCtaLabel ?? "Notify Me When Available") : `加入购物袋 · ${currencySymbol}${(unitPrice * qty).toLocaleString()}`}
        </Button>
      </div>

      <Button variant="outline" fullWidth>
        {pdpSpecs.secondaryCtaLabel ?? "免费申领面料小样礼盒"}
      </Button>

      <Accordion
        items={[
          {
            id: "craft",
            title: pdpSpecs.craftTitle ?? "材质与制造工艺",
            defaultOpen: true,
            content: pdpSpecs.craftCopy,
          },
          {
            id: "delivery",
            title: "配送与交付周期",
            content: pdpSpecs.deliveryCopy,
          },
        ]}
      />
    </div>
  );
};

export const FunnelCartDrawer: React.FC<{ data: BrandFunnelData }> = ({
  data,
}) => {
  const { cart } = data;
  const currencySymbol = data.currencySymbol ?? "$";
  const [qty, setQty] = useState(1);
  const [promo, setPromo] = useState("");
  const subtotal = cart.unitPrice * qty;
  const remaining = Math.max(0, cart.freeThreshold - subtotal);
  const pct = cart.freeThreshold > 0
    ? Math.min(100, Math.round((subtotal / cart.freeThreshold) * 100))
    : 0;

  return (
    <aside
      aria-label={`${data.brandName} 购物车`}
      style={{
        maxWidth: 420,
        border: "1px solid var(--ds-border-default)",
        borderRadius: "var(--ds-radius-card)",
        boxShadow: "var(--ds-shadow-overlay)",
        background: "var(--ds-bg-canvas)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid var(--ds-border-subtle)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <strong style={{ fontSize: 16 }}>购物车（{qty}）</strong>
        <Button variant="outline" size="sm">
          {cart.supportBtnLabel}
        </Button>
      </div>

      {cart.notice || cart.showProgress !== false ? (
        <div style={{ padding: "12px 20px", background: "var(--ds-bg-subtle)", fontSize: 12 }}>
          {cart.notice ? <span>{cart.notice}</span> : remaining > 0 ? (
            <span>
              再加购 {currencySymbol}{remaining.toLocaleString()} 即可解锁「{cart.thresholdCopy}」。
            </span>
          ) : (
            <strong>已解锁「{cart.thresholdCopy}」。</strong>
          )}
          {cart.showProgress !== false ? (
            <div style={{ height: 4, background: "var(--ds-border-subtle)", marginTop: 8 }}>
              <div
                style={{
                  height: "100%",
                  width: `${pct}%`,
                  background: "var(--ds-bg-inverse)",
                  transition: "width 200ms",
                }}
              />
            </div>
          ) : null}
        </div>
      ) : null}

      <div style={{ padding: 20, display: "grid", gap: 18 }}>
        <div
          style={{
            display: "flex",
            gap: 14,
            paddingBottom: 16,
            borderBottom: "1px solid var(--ds-border-subtle)",
          }}
        >
          <div
            style={{
              width: 76,
              height: 76,
              background: "var(--ds-bg-surface)",
              flexShrink: 0,
            }}
          />
          <div style={{ flex: 1, display: "grid", gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong style={{ fontSize: 14 }}>{cart.itemName}</strong>
              <span style={{ fontFamily: "var(--ds-font-mono)", fontSize: 14 }}>
                {currencySymbol}{subtotal.toLocaleString()}
              </span>
            </div>
            <span style={{ fontSize: 12, color: "var(--ds-text-muted)" }}>
              {cart.itemVariant}
            </span>
            <QuantityStepper value={qty} onChange={setQty} />
          </div>
        </div>

        {cart.includedItems?.length ? (
          <div style={{ padding: "14px 16px", background: "var(--ds-bg-subtle)", borderRadius: "var(--ds-radius-card)" }}>
            <strong style={{ fontSize: 13 }}>{cart.includedTitle ?? "随主商品附带"}</strong>
            <ul style={{ margin: "10px 0 0", paddingLeft: 18, color: "var(--ds-text-muted)", fontSize: 12, lineHeight: 1.7 }}>
              {cart.includedItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ) : null}

        <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
          <Input
            label="订阅邮箱或优惠码"
            placeholder="输入邮箱或折扣码"
            value={promo}
            onChange={(e) => setPromo(e.target.value)}
          />
          <Button variant="accent" size="md">
            应用
          </Button>
        </div>

        <div style={{ display: "grid", gap: 8, paddingTop: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15 }}>
            <span>商品小计</span>
            <strong style={{ fontFamily: "var(--ds-font-mono)" }}>
              {currencySymbol}{subtotal.toLocaleString()}
            </strong>
          </div>
          <Button variant="solid" size="lg" fullWidth>
            前往结账
          </Button>
        </div>
      </div>
    </aside>
  );
};

export const FunnelCheckoutForm: React.FC<{ data: BrandFunnelData }> = ({
  data,
}) => {
  const [email, setEmail] = useState("buyer@example.com");
  const [zip, setZip] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      style={{ maxWidth: 520, display: "grid", gap: 20 }}
    >
      <div
        style={{
          display: "flex",
          gap: 14,
          fontSize: 12,
          borderBottom: "1px solid var(--ds-border-subtle)",
          paddingBottom: 12,
        }}
      >
        <strong>1. 联系与收货信息（{data.brandName}）</strong>
        <span style={{ color: "var(--ds-text-muted)" }}>→</span>
        <span style={{ color: "var(--ds-text-muted)" }}>2. 配送时段</span>
        <span style={{ color: "var(--ds-text-muted)" }}>→</span>
        <span style={{ color: "var(--ds-text-muted)" }}>3. 支付方式</span>
      </div>

      <Input
        label="联系邮箱"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        errorMessage={
          submitted && !email.includes("@")
            ? "请输入有效的电子邮箱地址。"
            : undefined
        }
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Input label="名字（First Name）" placeholder="Alex" />
        <Input label="姓氏（Last Name）" placeholder="Morgan" />
      </div>

      <Input
        label="邮政编码（ZIP / Postal Code）"
        placeholder="10013"
        value={zip}
        onChange={(e) => setZip(e.target.value)}
        helperText={data.checkout?.postalHelperText ?? "用于预估大件家具白手套配送或盒装快递时效。"}
        errorMessage={
          submitted && !zip.trim()
            ? "请填写邮编以计算配送时间窗口。"
            : undefined
        }
      />

      <Button type="submit" variant="solid" size="lg" fullWidth>
        下一步：选择配送方式
      </Button>
    </form>
  );
};

export const FunnelAccountPortal: React.FC<{ data: BrandFunnelData }> = ({
  data,
}) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
      gap: 24,
    }}
  >
    <section className="ds-card" style={{ padding: 24, display: "grid", gap: 16 }}>
      <div>
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--ds-font-display)",
            fontSize: 22,
            fontWeight: 400,
          }}
        >
          会员登录 · {data.brandName}
        </h2>
        <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--ds-text-muted)" }}>
          Shopify Customer Account 一次性邮箱验证码登录。
        </p>
      </div>
      <Input label="电子邮箱" type="email" placeholder="you@domain.com" />
      <Button variant="solid" fullWidth>
        继续
      </Button>
    </section>

    <section className="ds-card" style={{ padding: 24, display: "grid", gap: 14 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <strong style={{ fontFamily: "var(--ds-font-mono)", fontSize: 13 }}>
          {data.account.orderNumber}
        </strong>
        <Badge tone="neutral">{data.account.orderStatus}</Badge>
      </div>
      <div style={{ fontSize: 15, fontWeight: 600 }}>{data.account.itemTitle}</div>
      <div style={{ fontSize: 13, color: "var(--ds-text-muted)", lineHeight: 1.55 }}>
        {data.account.orderNote}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        <Button variant="outline" size="sm">
          追踪物流
        </Button>
        <Button variant="ghost" size="sm">
          {data.account.secondaryActionLabel ?? "申领小样"}
        </Button>
      </div>
    </section>
  </div>
);
