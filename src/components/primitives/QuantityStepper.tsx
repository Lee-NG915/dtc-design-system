import React from "react";

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (next: number) => void;
  ariaLabel?: string;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  value,
  min = 1,
  max = 10,
  onChange,
  ariaLabel = "数量选择",
}) => (
  <div className="ds-stepper" role="group" aria-label={ariaLabel}>
    <button
      type="button"
      className="ds-stepper__btn"
      aria-label="减少数量"
      disabled={value <= min}
      onClick={() => onChange(Math.max(min, value - 1))}
    >
      −
    </button>
    <span className="ds-stepper__val" aria-live="polite">
      {value}
    </span>
    <button
      type="button"
      className="ds-stepper__btn"
      aria-label="增加数量"
      disabled={value >= max}
      onClick={() => onChange(Math.min(max, value + 1))}
    >
      +
    </button>
  </div>
);
