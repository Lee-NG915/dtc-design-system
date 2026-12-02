const channel = (value: number) => {
  const normalized = value / 255;
  return normalized <= 0.04045
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
};

export const relativeLuminance = (hex: string) => {
  const value = hex.replace("#", "");
  const rgb = [0, 2, 4].map((offset) => Number.parseInt(value.slice(offset, offset + 2), 16));
  return 0.2126 * channel(rgb[0]) + 0.7152 * channel(rgb[1]) + 0.0722 * channel(rgb[2]);
};

export const contrastRatio = (first: string, second: string) => {
  const a = relativeLuminance(first);
  const b = relativeLuminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

export const bestContrastInk = (background: string) => {
  const candidates = [
    { ink: "#FFFFFF", ratio: contrastRatio(background, "#FFFFFF") },
    { ink: "#000000", ratio: contrastRatio(background, "#000000") },
  ];
  const best = candidates.sort((a, b) => b.ratio - a.ratio)[0];
  const grade = best.ratio >= 4.5 ? "AA" : best.ratio >= 3 ? "AA Large" : "Below AA";
  return { ...best, grade, label: `${best.ink === "#FFFFFF" ? "白" : "黑"}字 ${best.ratio.toFixed(2)}:1 · ${grade}` };
};
