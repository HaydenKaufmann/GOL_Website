import { ReactNode } from "react";

export interface CollapsibleWriteupProps {
  id: string;
  title: string;
  children: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

export function CollapsibleWriteup({ id, title, children, isOpen, onToggle }: CollapsibleWriteupProps) {
  return (
    <article
      className={`writeup-group ${isOpen ? "writeup-group--open" : ""}`}
      id={id}
    >
      <button
        type="button"
        className="writeup-group__trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-body`}
        id={`${id}-trigger`}
      >
        <span className="writeup-group__title">{title}</span>
        <span className="writeup-group__icon" aria-hidden="true">
          {isOpen ? "▼" : "▶"}
        </span>
      </button>
      <div
        id={`${id}-body`}
        className="writeup-group__body"
        role="region"
        aria-labelledby={`${id}-trigger`}
        hidden={!isOpen}
      >
        <div className="writeup-group__inner">{children}</div>
      </div>
    </article>
  );
}
