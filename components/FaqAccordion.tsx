import type { FaqItem } from "@/lib/content";

interface FaqAccordionProps {
  items: readonly FaqItem[];
  listClassName?: string;
  itemClassName?: string;
  answerClassName?: string;
  defaultOpenFirst?: boolean;
}

export function FaqAccordion({
  items,
  listClassName = "faq",
  itemClassName,
  answerClassName,
  defaultOpenFirst = false,
}: FaqAccordionProps) {
  return (
    <div className={listClassName}>
      {items.map((faq, index) => (
        <details
          key={faq.question}
          className={itemClassName}
          open={defaultOpenFirst && index === 0 ? true : undefined}
        >
          <summary>{faq.question}</summary>
          <p className={answerClassName}>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
