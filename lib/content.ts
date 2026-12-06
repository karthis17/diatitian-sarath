import { SITE_CONTACT, SITE_URL } from "./services";

export interface PlanItem {
  name: string;
  duration: string;
  comparePrice: string;
  price: string;
  discount: string;
  tag?: string;
  features: readonly string[];
  featured: boolean;
}

export interface ClientStory {
  quote: string;
  result: string;
  initial: string;
  name: string;
  program: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}


export const PLANS: readonly PlanItem[] = [
  {
    name: "1 Month Plan",
    duration: "1 month · to get started",
    comparePrice: "₹19,998",
    price: "₹9,999",
    discount: "50% off",
    features: [
      "Personalised clinical diet chart",
      "Daily follow-up check-ins",
      "Direct WhatsApp chat support",
      "Tamil & Indian meal swap options",
    ],
    featured: false,
  },
  {
    name: "2 Months Plan",
    duration: "2 months · steady hormone & fat-loss momentum",
    comparePrice: "₹29,998",
    price: "₹14,999",
    discount: "50% off",
    tag: "Most chosen",
    features: [
      "Personalised clinical diet chart",
      "Daily follow-up review calls",
      "Direct WhatsApp support",
      "Blood report evaluation & plan updates",
      "Eating-out & travel guidance",
    ],
    featured: true,
  },
  {
    name: "3 Months Plan",
    duration: "3 months · complete transformation",
    comparePrice: "₹49,998",
    price: "₹24,999",
    discount: "50% off",
    features: [
      "Personalised clinical diet chart",
      "Daily follow-up review calls",
      "Plan reviewed against new lab reports",
      "Priority WhatsApp support",
      "Long-term maintenance transition",
    ],
    featured: false,
  },
];
]

export const CLIENT_STORIES: readonly ClientStory[] = [
  {
    quote:
      "My cycles became regular after 4 months with Sarath. The best part was I never had to starve myself or cut out home food.",
    result: "Regular cycles in 4 months",
    initial: "P",
    name: "Priya S.",
    program: "PCOS / PCOD & weight balance",
  },
  {
    quote:
      "With simple Tamil-friendly swaps and daily check-ins, my thyroid fatigue eased and I lost 6 kg steadily without feeling weak.",
    result: "6 kg fat loss & steady energy",
    initial: "K",
    name: "Kavitha M.",
    program: "Thyroid health & fat loss",
  },
  {
    quote:
      "After delivery I was exhausted and worried about milk supply. Sarath built quick family-pot meals that restored my energy and helped me drop 5 kg safely.",
    result: "5 kg gentle fat loss & better energy",
    initial: "A",
    name: "Anitha R.",
    program: "Postpartum & lactation recovery",
  },
  {
    quote:
      "Daily WhatsApp follow-ups kept me consistent even during work travel and family weddings. No rebound weight after finishing my 3-month plan.",
    result: "8 kg lost with zero rebound",
    initial: "D",
    name: "Deepa V.",
    program: "Sustainable weight & fat loss",
  },
];

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "Do I need to stop my medication?",
    answer:
      "No. Diet plans work alongside your doctor’s treatment. Never change or stop medication without talking to your doctor, and I’ll keep my advice in line with it.",
  },
  {
    question: "How do consultations happen?",
    answer:
      "Everything is online. You can book a Phone Call Consultation (₹800) or a WhatsApp Chat Consultation (₹500) to review your history, lab reports and goals.",
  },
  {
    question: "How soon will I see changes?",
    answer:
      "Many people notice better energy and digestion within the first two weeks. Changes in weight, cycles or blood reports take longer and depend on your condition.",
  },
  {
    question: "Will I have to give up foods I love?",
    answer:
      "Rarely. We adjust portions, timing and pairings first, so you can keep the foods that matter to you.",
  },
  {
    question: "Do you give diet plans for vegetarians?",
    answer:
      "Yes. Every plan is built around everyday Tamil and Indian home food from your own kitchen — including vegetarian staples like idli, dosa, rice, sambar, dal, poriyal, sprouts, curd, paneer, sundal and chapati, with practical protein pairings.",
  },
  {
    question: "Can I consult from abroad?",
    answer:
      "Yes. All consultations and programs are 100% online. Clients across India and abroad can book a Phone Call or WhatsApp Chat Consultation and receive personalised diet charts and daily WhatsApp follow-ups across time zones.",
  },
  {
    question: "What is the difference between the phone and WhatsApp consultation?",
    answer:
      "A Phone Call Consultation (₹800) is a 1-on-1 voice call where we discuss your medical history, lab reports, routine and goals in detail. A WhatsApp Chat Consultation (₹500) covers the same review of your history, lab reports and goals over WhatsApp messages — ideal if you prefer texting or are consulting from abroad.",
  },
];

export const PHONE_TEL_HREF = `tel:${SITE_CONTACT.phonePrimaryDisplay.replace(/\s+/g, "")}`;

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href ? (item.href === "/" ? SITE_URL : `${SITE_URL}${item.href}`) : SITE_URL,
    })),
  };
}
