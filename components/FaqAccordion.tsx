import type { FaqItem } from "@/lib/content";

interface FaqAccordionProps {
  items: readonly FaqItem[];
  listClassName?: string;
  itemClassName?: string;
  answerClassName?: string;
}

export function FaqAccordion({
  items,
  listClassName = "faq",
  itemClassName,
  answerClassName,
}: FaqAccordionProps) {
  return (
    <div className={listClassName}>
      {items.map((faq) => (
        <details key={faq.question} className={itemClassName}>
          <summary>{faq.question}</summary>
          <p className={answerClassName}>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
