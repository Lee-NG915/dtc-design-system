import React from "react";

export interface SwatchOption {
  id: string;
  name: string;
  material: string;
  hex: string;
  outOfStock?: boolean;
}

export interface SwatchSelectorProps {
  label?: string;
  options: SwatchOption[];
  value: string;
  onChange: (id: string) => void;
}

export const SwatchSelector: React.FC<SwatchSelectorProps> = ({
  label = "Upholstery",
  options,
  value,
  onChange,
}) => {
  const selected = options.find((o) => o.id === value) || options[0];

  return (
    <div className="ds-swatch-group">
      <div className="ds-swatch-header">
        <span>
          <strong>{label}:</strong> {selected?.name}
        </span>
        <span style={{ color: "var(--ds-text-muted)", fontSize: 12 }}>
          {selected?.material}
        </span>
      </div>
      <div className="ds-swatch-list" role="radiogroup" aria-label={label}>
        {options.map((opt) => {
          const checked = opt.id === value;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={`${opt.name} (${opt.material})${opt.outOfStock ? " - Out of stock" : ""}`}
              title={`${opt.name} · ${opt.material}`}
              disabled={opt.outOfStock}
              className="ds-swatch"
              onClick={() => onChange(opt.id)}
            >
              <span
                className="ds-swatch__fill"
                style={{ backgroundColor: opt.hex }}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};
