import { ReactNode } from "react";

export interface ExpandableSectionProps {
  id: string;
  title: ReactNode;
  children: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
}

export function ExpandableSection({ id, title, children, isOpen, onToggle }: ExpandableSectionProps) {
  return (
    <section className={`writeup-expandable ${isOpen ? "writeup-expandable--open" : ""}`} id={id}>
      <button
        type="button"
        className="writeup-expandable__trigger"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`${id}-body`}
        id={`${id}-trigger`}
      >
        <span className="writeup-expandable__title">{title}</span>
        <span className="writeup-expandable__icon" aria-hidden="true">
          {isOpen ? "▼" : "▶"}
        </span>
      </button>
      <div
        id={`${id}-body`}
        className="writeup-expandable__body"
        role="region"
        aria-labelledby={`${id}-trigger`}
        hidden={!isOpen}
      >
        {children}
      </div>
    </section>
  );
}
