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
    basePrices: Record<"80\"" | "90\"" | "100\"", number>;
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
  };
  account: {
    orderNumber: string;
    orderStatus: string;
    itemTitle: string;
    orderNote: string;
  };
}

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
            color: "var(--ds-text-primary)",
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
            {drawerOpen ? "Close" : "Menu"}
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
          aria-label={`${data.brandName} primary navigation`}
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
            Account
          </Button>
          <Button
            variant={transparentOverlay ? "underline" : "outline"}
            size="sm"
            style={transparentOverlay ? { color: "#FFFFFF" } : undefined}
          >
            Bag (1)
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
          <div>
            <div style={{ fontSize: 11, color: "var(--ds-text-muted)", marginBottom: 8 }}>
              SEATING
            </div>
            <div style={{ display: "grid", gap: 6 }}>
              <span>Sofas</span>
              <span>Sectionals</span>
              <span>Modular Seating</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: "var(--ds-text-muted)", marginBottom: 8 }}>
              MATERIALS
            </div>
            <div style={{ display: "grid", gap: 6 }}>
              <span>Order Free Swatches</span>
              <span>Performance Fabrics</span>
              <span>Frame Specifications</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 11, color: "var(--ds-text-muted)", marginBottom: 8 }}>
              SERVICES
            </div>
            <div style={{ display: "grid", gap: 6 }}>
              <span>Delivery & Returns</span>
              <span>Trade Program</span>
              <span>Track Order</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const FunnelCollectionPLP: React.FC<{ data: BrandFunnelData }> = ({
  data,
}) => {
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
          Home / Living / Sofas
        </div>
        <Input
          label="Filter Collection"
          placeholder="Search silhouette..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Accordion
          allowMultiple
          items={[
            {
              id: "width",
              title: "Width & Configuration",
              defaultOpen: true,
              content: '75"–85" · 86"–95" · Modular L-Sectional',
            },
            {
              id: "fabric",
              title: "Upholstery & Swatches",
              defaultOpen: true,
              content: "Performance Linen · Bouclé · Performance Velvet · Leather",
            },
          ]}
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
            {data.brandName} · Sofas ({data.products.length})
          </h2>
          <Button variant="outline" size="sm">
            Sort: Featured ▾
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
                  <Badge tone={p.tag.includes("Off") ? "sale" : "neutral"}>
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
                    label="Finish"
                    options={p.swatches}
                    value={activeSwatches[p.id]}
                    onChange={(val) =>
                      setActiveSwatches((prev) => ({ ...prev, [p.id]: val }))
                    }
                  />
                  <Button variant="underline" size="sm">
                    Explore Piece →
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
  const [swatch, setSwatch] = useState(pdpSpecs.swatches[0].id);
  const [length, setLength] = useState<'80"' | '90"' | '100"'>('90"');
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const unitPrice = pdpSpecs.basePrices[length];

  return (
    <div style={{ maxWidth: 460, display: "grid", gap: 18 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Badge tone={pdpSpecs.badgePrimary.includes("Off") ? "sale" : "neutral"}>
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
            gap: 12,
            alignItems: "baseline",
          }}
        >
          <strong style={{ fontSize: 20, fontFamily: "var(--ds-font-mono)" }}>
            ${(unitPrice * qty).toLocaleString()}
          </strong>
          <span style={{ fontSize: 13, color: "var(--ds-text-muted)" }}>
            or ${Math.round((unitPrice * qty) / 12)}/mo at 0% APR
          </span>
        </div>
      </div>

      <SwatchSelector
        label="Upholstery"
        options={pdpSpecs.swatches}
        value={swatch}
        onChange={setSwatch}
      />

      <div style={{ display: "grid", gap: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 600 }}>Width: {length}</span>
        <div style={{ display: "flex", gap: 8 }}>
          {(['80"', '90"', '100"'] as const).map((len) => (
            <Button
              key={len}
              variant={length === len ? "solid" : "outline"}
              size="sm"
              onClick={() => setLength(len)}
            >
              {len}
            </Button>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <QuantityStepper value={qty} onChange={setQty} />
        <Button
          variant="solid"
          size="lg"
          fullWidth
          onClick={() => {
            setAdded(true);
            setTimeout(() => setAdded(false), 1800);
          }}
        >
          {added
            ? "Added to Bag ✓"
            : `Add to Bag · $${(unitPrice * qty).toLocaleString()}`}
        </Button>
      </div>

      <Button variant="outline" fullWidth>
        Order Complimentary Swatch Kit
      </Button>

      <Accordion
        items={[
          {
            id: "craft",
            title: "Materials & Construction",
            defaultOpen: true,
            content: pdpSpecs.craftCopy,
          },
          {
            id: "delivery",
            title: "Delivery & Lead Time",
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
  const [qty, setQty] = useState(1);
  const [promo, setPromo] = useState("");
  const subtotal = cart.unitPrice * qty;
  const remaining = Math.max(0, cart.freeThreshold - subtotal);
  const pct = Math.min(100, Math.round((subtotal / cart.freeThreshold) * 100));

  return (
    <aside
      aria-label={`${data.brandName} shopping cart`}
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
        <strong style={{ fontSize: 16 }}>Your Shopping Cart ({qty})</strong>
        <Button variant="outline" size="sm">
          {cart.supportBtnLabel}
        </Button>
      </div>

      <div style={{ padding: "12px 20px", background: "var(--ds-bg-subtle)", fontSize: 12 }}>
        {remaining > 0 ? (
          <span>
            Add ${remaining.toLocaleString()} more to unlock {cart.thresholdCopy}.
          </span>
        ) : (
          <strong>{cart.thresholdCopy} unlocked.</strong>
        )}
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
      </div>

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
                ${subtotal.toLocaleString()}
              </span>
            </div>
            <span style={{ fontSize: 12, color: "var(--ds-text-muted)" }}>
              {cart.itemVariant}
            </span>
            <QuantityStepper value={qty} onChange={setQty} />
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "flex-end" }}>
          <Input
            label="Email or Trade Code"
            placeholder="Enter email or code"
            value={promo}
            onChange={(e) => setPromo(e.target.value)}
          />
          <Button variant="accent" size="md">
            Apply
          </Button>
        </div>

        <div style={{ display: "grid", gap: 8, paddingTop: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15 }}>
            <span>Subtotal</span>
            <strong style={{ fontFamily: "var(--ds-font-mono)" }}>
              ${subtotal.toLocaleString()}
            </strong>
          </div>
          <Button variant="solid" size="lg" fullWidth>
            Proceed to Checkout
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
        <strong>1. Contact & Shipping ({data.brandName})</strong>
        <span style={{ color: "var(--ds-text-muted)" }}>→</span>
        <span style={{ color: "var(--ds-text-muted)" }}>2. Delivery Window</span>
        <span style={{ color: "var(--ds-text-muted)" }}>→</span>
        <span style={{ color: "var(--ds-text-muted)" }}>3. Payment</span>
      </div>

      <Input
        label="Contact Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        errorMessage={
          submitted && !email.includes("@")
            ? "Please enter a valid email address."
            : undefined
        }
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <Input label="First Name" placeholder="Alex" />
        <Input label="Last Name" placeholder="Morgan" />
      </div>

      <Input
        label="ZIP / Postal Code"
        placeholder="10013"
        value={zip}
        onChange={(e) => setZip(e.target.value)}
        helperText="Used to estimate freight or box delivery timeline."
        errorMessage={
          submitted && !zip.trim()
            ? "Postal code is required to calculate delivery window."
            : undefined
        }
      />

      <Button type="submit" variant="solid" size="lg" fullWidth>
        Continue to Delivery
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
          Sign in · {data.brandName}
        </h2>
        <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--ds-text-muted)" }}>
          Shopify Customer Account one-time email verification code.
        </p>
      </div>
      <Input label="Email" type="email" placeholder="you@domain.com" />
      <Button variant="solid" fullWidth>
        Continue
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
          Track Shipment
        </Button>
        <Button variant="ghost" size="sm">
          Order Swatches
        </Button>
      </div>
    </section>
  </div>
);
