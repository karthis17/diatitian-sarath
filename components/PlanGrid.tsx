import { PLANS, type PlanItem } from "@/lib/content";

interface PlanGridProps {
  plans?: readonly PlanItem[];
  headingLevel?: "h2" | "h3";
}

export function PlanGrid({
  plans = PLANS,
  headingLevel = "h3",
}: PlanGridProps) {
  const Heading = headingLevel;

  return (
    <div className="plan-grid">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={plan.featured ? "plan pick" : "plan"}
        >
          {plan.tag ? <span className="tag">{plan.tag}</span> : null}
          <Heading>{plan.name}</Heading>
          <p className="for">{plan.duration}</p>
          <div className="price-row">
            <span className="price">{plan.price}</span>
            <s
              className="price-compare"
              aria-label={`Regular price ${plan.comparePrice}`}
            >
              {plan.comparePrice}
            </s>
            <span className="price-save">{plan.discount}</span>
          </div>
          <ul>
            {plan.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <a
            className={plan.featured ? "btn btn-primary" : "btn btn-ghost"}
            href="#book"
          >
            Get Started
          </a>
        </div>
      ))}
    </div>
  );
}
