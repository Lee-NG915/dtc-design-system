import React, { useId, useState } from "react";

export interface AccordionItemData {
  id: string;
  title: string;
  content: React.ReactNode;
  defaultOpen?: boolean;
}

export interface AccordionProps {
  items: AccordionItemData[];
  /** Allow multiple sections to stay expanded simultaneously (e.g. PLP filter drawer) */
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  allowMultiple = false,
}) => {
  const baseId = useId();
  const [openIds, setOpenIds] = useState<string[]>(() =>
    items.filter((i) => i.defaultOpen).map((i) => i.id),
  );

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (allowMultiple) {
        return exists ? prev.filter((x) => x !== id) : [...prev, id];
      }
      return exists ? [] : [id];
    });
  };

  return (
    <div className="ds-accordion">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div className="ds-accordion__item" key={item.id}>
            <button
              id={triggerId}
              type="button"
              className="ds-accordion__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.id)}
            >
              <span>{item.title}</span>
              <span className="ds-accordion__icon" aria-hidden="true">
                ▾
              </span>
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="ds-accordion__panel"
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
