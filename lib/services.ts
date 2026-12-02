export type ServiceTone = "rose" | "sun-soft" | "sky" | "lilac" | "mint";

export interface ServicePillar {
  title: string;
  description: string;
}

export interface SampleMeal {
  time: string;
  title: string;
  details: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  icon: string;
  tone: ServiceTone;
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  whoItIsFor: string;
  timeline: string;
  checkIns: string;
  kitchenFocus: string;
  overview: string[];
  pillars: ServicePillar[];
  sampleDay: SampleMeal[];
  included: string[];
  faqs: ServiceFaq[];
}

export const SITE_CONTACT = {
  brand: "Dietitian Sarath",
  credential: "MSc Clinical Nutrition",
  tagline: "Evidence-based · Practical · Tamil-friendly",
  whatsappPrimaryUrl: "https://wa.me/916381601975",
  whatsappSecondaryUrl: "https://wa.me/916381612638",
  phonePrimaryDisplay: "+91 63816 01975",
  phoneSecondaryDisplay: "+91 63816 12638",
  email: "hello@dietitiansarath.com",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "pcod-pcos",
    title: "PCOD / PCOS",
    shortDescription:
      "Balance hormones, improve insulin sensitivity and support regular cycles.",
    icon: "🌸",
    tone: "rose",
    eyebrow: "Hormonal nutrition · PCOD & PCOS",
    heroTitle: "Support regular cycles and insulin balance without cutting out home food.",
    heroLead:
      "A practical, hormone-friendly Indian diet plan tailored to your cycle pattern, lab reports, cravings and daily schedule — including fertility, period regularity and postpartum hormonal support.",
    whoItIsFor: "Irregular cycles, insulin resistance, acne, fatigue & fertility prep",
    timeline: "12–16 weeks for steady cycle rhythm",
    checkIns: "Weekly WhatsApp & call reviews",
    kitchenFocus: "Millets, dal, fermented batters & balanced plates",
    overview: [
      "PCOD and PCOS are rarely solved by skipping rice or starving through dinner. When meals leave you hungry, stress hormones rise and cravings hit harder.",
      "We structure protein, fibre and healthy fats around the Indian and Tamil-friendly meals you already cook — so blood sugar stays steady, ovulation is supported and energy improves through the day.",
    ],
    pillars: [
      {
        title: "Insulin sensitivity first",
        description:
          "Smart meal pairing with protein and vegetables before refined carbs to blunt post-meal glucose spikes.",
      },
      {
        title: "Cycle-aware adjustments",
        description:
          "Targeted iron, magnesium, omega-3 and seed-cycling options aligned to your energy and PMS symptoms.",
      },
      {
        title: "Sustainable fat loss if needed",
        description:
          "Gentle calorie balance without crash dieting, protecting muscle mass, hair health and thyroid function.",
      },
      {
        title: "Women’s life-stage support",
        description:
          "Practical guidance for conception prep, irregular periods, perimenopause and postpartum hormonal recovery.",
      },
    ],
    sampleDay: [
      {
        time: "Morning",
        title: "Soaked methi water + protein breakfast",
        details: "2 ragi or moong dal dosas with sambar and 1 boiled egg or paneer bhurji.",
      },
      {
        time: "Mid-morning",
        title: "Seasonal fruit + seeds",
        details: "Guava or papaya with soaked almonds and pumpkin seeds.",
      },
      {
        time: "Lunch",
        title: "Balanced home plate",
        details: "Hand-pounded rice or phulkas, generous poriyal/kootu, thick dal or fish curry and curd.",
      },
      {
        time: "Dinner",
        title: "Light, early & satisfying",
        details: "Vegetable adai or millet khichdi with roasted chana chutney and sautéed greens.",
      },
    ],
    included: [
      "Full evaluation of LH/FSH, fasting insulin, HbA1c, vitamin D and B12 reports",
      "Customised weekly meal chart built around your family kitchen",
      "Craving & eating-out swaps so social meals stay stress-free",
      "Direct WhatsApp guidance between weekly check-in calls",
    ],
    faqs: [
      {
        question: "Do I have to quit rice, dairy or gluten completely?",
        answer:
          "Usually no. Unless you have a diagnosed intolerance, we adjust portions, meal order and combinations first so your plan feels livable long term.",
      },
      {
        question: "Can this help if I am trying to conceive with PCOS?",
        answer:
          "Yes. Improving insulin sensitivity, nutrient stores (folate, iron, vitamin D) and cycle regularity builds a stronger foundation alongside your gynaecologist’s care.",
      },
      {
        question: "How long before cycles start regulating?",
        answer:
          "Energy, bloating and cravings often improve within 2–3 weeks. Cycle rhythm typically responds over 3–4 months of steady habits.",
      },
    ],
  },
  {
    slug: "thyroid",
    title: "Thyroid",
    shortDescription:
      "Meals that support metabolism, energy and steady weight.",
    icon: "🍵",
    tone: "sun-soft",
    eyebrow: "Metabolic care · Hypothyroid & Hashimoto’s",
    heroTitle: "Steady energy, calmer digestion and realistic weight control with thyroid care.",
    heroLead:
      "Built around your thyroid medication timing, morning routine and nutrient needs so fatigue and stubborn weight don’t run your week.",
    whoItIsFor: "Hypothyroidism, subclinical thyroid, Hashimoto’s & afternoon fatigue",
    timeline: "8–12 weeks for energy & steady weight shift",
    checkIns: "Weekly progress & symptom check-ins",
    kitchenFocus: "Selenium, zinc, iron & gut-friendly Indian meals",
    overview: [
      "Living with hypothyroidism often means feeling exhausted despite eating very little. Extreme calorie cuts only slow your metabolism further and worsen hair fall.",
      "Together, we align your morning tablet gap, fix micronutrient gaps like iron, selenium and vitamin D, and build protein-rich everyday meals that keep digestion light and energy steady.",
    ],
    pillars: [
      {
        title: "Medication-safe meal timing",
        description:
          "Clear morning spacing around thyroxine, coffee, calcium and iron supplements so absorption isn’t blocked.",
      },
      {
        title: "Metabolism-supporting protein",
        description:
          "Realistic vegetarian or non-vegetarian protein targets across breakfast, lunch and dinner.",
      },
      {
        title: "Key thyroid micronutrients",
        description:
          "Whole-food sources of selenium, zinc, iodine and B-vitamins without relying on extreme detoxes.",
      },
      {
        title: "Gut & bloating relief",
        description:
          "Warm, well-cooked fibre and fermented foods that ease constipation and sluggishness.",
      },
    ],
    sampleDay: [
      {
        time: "Early Morning",
        title: "Thyroid tablet gap respected",
        details: "Plain warm water after medication; tea/coffee and breakfast 45–60 minutes later.",
      },
      {
        time: "Breakfast",
        title: "Warm, protein-led start",
        details: "Idli with sambar and a side of egg whites or roasted gram podi + soaked walnuts.",
      },
      {
        time: "Lunch",
        title: "Steady afternoon energy",
        details: "2 chapatis or moderate rice, keerai/greens, dal tadka, curd and cooked vegetables.",
      },
      {
        time: "Dinner",
        title: "Easy-to-digest evening meal",
        details: "Vegetable soup with grilled paneer/chicken or moong dal cheela with mint chutney.",
      },
    ],
    included: [
      "Review of TSH, Free T3, Free T4, TPO antibodies and ferritin/vitamin D",
      "Exact schedule for thyroxine, tea/coffee and supplements",
      "Simple movement and sleep-support routines tailored to low-energy days",
      "Ongoing tweaks as lab markers and energy shift",
    ],
    faqs: [
      {
        question: "Do I have to avoid cabbage, cauliflower and broccoli forever?",
        answer:
          "No. Normal portions of thoroughly cooked cruciferous vegetables are safe for most people with thyroid conditions; we avoid raw excess rather than banning healthy sabzis.",
      },
      {
        question: "Can diet replace my thyroid tablet?",
        answer:
          "No. Nutrition supports symptom relief, weight and lab stability alongside your doctor’s prescription. Never change your dosage without your physician.",
      },
    ],
  },
  {
    slug: "diabetes",
    title: "Diabetes",
    shortDescription:
      "Balanced Indian meals that keep blood sugar steady, without bland food.",
    icon: "🩸",
    tone: "sky",
    eyebrow: "Glycaemic care · Type 2 & Prediabetes",
    heroTitle: "Keep fasting and post-meal sugars steady with real Indian flavour.",
    heroLead:
      "Evidence-based portion structure, meal sequencing and smart grain swaps so your HbA1c comes down without eating boiled, tasteless food.",
    whoItIsFor: "Type 2 diabetes, prediabetes, gestational diabetes & high HbA1c",
    timeline: "4–12 weeks for measurable glucose stability",
    checkIns: "Weekly sugar-log review & plan updates",
    kitchenFocus: "Low-GI plates, fibre starters & balanced South/North Indian meals",
    overview: [
      "Most people with diabetes are handed a rigid sheet telling them to stop fruits, skip dinner or eat plain oats every day. That rarely lasts beyond two weeks.",
      "Instead, we track how your actual meals affect your fasting and post-prandial readings, then adjust fibre, protein and carb portions so your numbers steady while you eat with your family.",
    ],
    pillars: [
      {
        title: "Meal order & glucose curves",
        description:
          "Simple plate sequencing (fibre, protein, then carbs) to flatten post-meal spikes.",
      },
      {
        title: "Smart grain & portion swaps",
        description:
          "Right-sized portions of parboiled rice, millets, besan and whole wheat without guesswork.",
      },
      {
        title: "Safe fruit & snacking",
        description:
          "Knowing which fruits, nuts and evening snacks fit your sugar targets without evening crashes.",
      },
      {
        title: "Medication-aligned nutrition",
        description:
          "Plans coordinated safely with your current oral medicines or insulin schedule to avoid lows.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast",
        title: "Low-GI morning meal",
        details: "2 pesarattu or ragi-oats uttapam with vegetable sambar and unsweetened filter coffee/tea.",
      },
      {
        time: "Mid-morning",
        title: "Controlled fruit + nuts",
        details: "1 small apple or 100g guava with 6 almonds.",
      },
      {
        time: "Lunch",
        title: "Plate method Indian thali",
        details: "Half plate cucumber salad & poriyal, quarter plate dal/chicken, quarter plate rice + buttermilk.",
      },
      {
        time: "Dinner",
        title: "Light evening glycaemic control",
        details: "2 phulkas with palak paneer or chana masala and a short 10-minute post-meal walk.",
      },
    ],
    included: [
      "Review of fasting sugar, PPBS, HbA1c, lipid profile and kidney markers",
      "Weekly blood sugar log check-ins and meal adjustments",
      "Festival, travel and restaurant meal strategies",
      "Practical 10-minute post-meal habit guidance",
    ],
    faqs: [
      {
        question: "Can I eat rice at lunch if I have Type 2 diabetes?",
        answer:
          "Yes, for most clients. When rice is portion-controlled and paired with generous vegetables, dal or fish/chicken, post-meal blood sugar stays far steadier.",
      },
      {
        question: "Will my doctor need to review my medicines as my sugar improves?",
        answer:
          "Yes — as your readings improve, share your logs with your doctor so they can safely adjust any medication dosage if needed.",
      },
    ],
  },
  {
    slug: "weight-loss",
    title: "Weight loss",
    shortDescription:
      "Sustainable fat loss with food you can keep eating for years.",
    icon: "🥗",
    tone: "lilac",
    eyebrow: "Body composition · Sustainable Fat Loss",
    heroTitle: "Lose fat steadily without starvation diets, powders or rebound weight.",
    heroLead:
      "Designed for busy workdays and family kitchens — high-satiety Indian meals that protect your strength, mood and social life.",
    whoItIsFor: "Belly fat, stubborn weight, postpartum weight & desk-job schedules",
    timeline: "Steady 2–3 kg/month fat loss pace",
    checkIns: "Weekly measurements, habits & meal tweaks",
    kitchenFocus: "High-volume sabzis, everyday protein & zero-guilt swaps",
    overview: [
      "Fast crash diets drop water and muscle for three weeks, then leave you exhausted and heavier a few months later.",
      "We build a moderate, comfortable calorie deficit filled with protein, fibre and familiar home flavours — plus realistic ways to handle weddings, work travel and weekend meals without starting over on Monday.",
    ],
    pillars: [
      {
        title: "Fat loss, not muscle loss",
        description:
          "Consistent protein across meals so inches drop while strength, hair and energy hold steady.",
      },
      {
        title: "Hunger & craving control",
        description:
          "High-volume vegetables, smart evening snacks and hydration timing so 5 pm cravings don’t derail dinner.",
      },
      {
        title: "Family-kitchen friendly",
        description:
          "One pot for the family, smart plating for you — no cooking two separate menus every day.",
      },
      {
        title: "Weekend & eating-out playbook",
        description:
          "Simple rules for biriyani, restaurant dinners and celebrations without guilt.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast",
        title: "Filling, protein-rich start",
        details: "2 egg omelette with vegetables + 1 toast, or 2 idlis with thick dal sambar and sprouts.",
      },
      {
        time: "Lunch",
        title: "Balanced home meal",
        details: "Portioned rice or 2 rotis, 1 bowl curd, generous mixed veg curry and grilled fish/soya/dal.",
      },
      {
        time: "Evening",
        title: "Craving-proof 5 pm snack",
        details: "Roasted makhana or sundal with tea/coffee instead of fried snacks.",
      },
      {
        time: "Dinner",
        title: "Protein-forward light dinner",
        details: "Paneer tikka salad bowl or 2 vegetable dosas with chicken/lentil soup.",
      },
    ],
    included: [
      "Custom calorie and protein targets matched to your height, work routine and activity",
      "Weekly photo/inch-loss and habit check-ins",
      "Office tiffin and travel meal options",
      "Maintenance transition plan so weight stays off",
    ],
    faqs: [
      {
        question: "Do I need an intense gym routine to lose weight on this plan?",
        answer:
          "No. Nutrition drives most of fat loss. Daily steps and simple home strength work (even 20–30 minutes, 3 times a week) are plenty to get great results.",
      },
      {
        question: "Are protein powders or fat-burner supplements required?",
        answer:
          "Never required. We prioritise regular kitchen foods first and only discuss optional supplements if your routine genuinely needs convenience.",
      },
    ],
  },
  {
    slug: "weight-gain",
    title: "Weight gain",
    shortDescription:
      "Nourishing, calorie-rich meals to build strength the healthy way.",
    icon: "🥜",
    tone: "mint",
    eyebrow: "Strength & nourishment · Healthy Weight Gain",
    heroTitle: "Build healthy weight, stamina and muscle without feeling overly stuffed.",
    heroLead:
      "Calorie-dense, gut-comfortable Indian meals that help underweight adults and hard-gainers gain steady mass instead of relying on junk food.",
    whoItIsFor: "Underweight adults, low appetite, fast metabolism & post-illness recovery",
    timeline: "8–12 weeks for steady lean mass gain",
    checkIns: "Weekly appetite, digestion & weight check-ins",
    kitchenFocus: "Nutrient-dense smoothies, nuts, ghee, paneer, eggs & legumes",
    overview: [
      "Being told to 'just eat more' doesn’t help when your appetite fills up quickly or your digestion feels heavy after large plates.",
      "We focus on calorie density without excess volume — using smart additions like nut butters, banana-oat smoothies, paneer, eggs, ghee and timed snacks so you nourish your body comfortably every day.",
    ],
    pillars: [
      {
        title: "High nutrition in small volumes",
        description:
          "Energy-dense additions that boost calories cleanly without leaving you bloated.",
      },
      {
        title: "Digestive comfort first",
        description:
          "Spacing meals and choosing easy-to-absorb proteins so your gut handles extra nourishment smoothly.",
      },
      {
        title: "Lean mass over empty fat",
        description:
          "Paired protein and strength-training guidance so weight settles cleanly with better stamina.",
      },
      {
        title: "Appetite rhythm building",
        description:
          "Consistent meal windows and liquid nourishment options for low-appetite mornings.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast",
        title: "Calorie-dense morning start",
        details: "3 stuffed paneer/egg parathas or 3 dosas with peanut chutney + 1 banana-almond shake.",
      },
      {
        time: "Mid-morning",
        title: "Easy energy boost",
        details: "Handful of dates, cashews and roasted peanuts.",
      },
      {
        time: "Lunch",
        title: "Hearty home thali",
        details: "Rice with 1 tsp ghee, thick dal, chicken/paneer curry, potato poriyal and sweet curd.",
      },
      {
        time: "Bedtime",
        title: "Overnight recovery sip",
        details: "Warm turmeric milk with soaked badam/fig paste or roasted chana.",
      },
    ],
    included: [
      "Screening for underlying causes of low weight (iron, B12, thyroid, gut absorption)",
      "Low-volume, high-calorie smoothie and snack recipes",
      "Beginner home/gym strength pairing checklist",
      "Weekly weight and digestion tracking via WhatsApp",
    ],
    faqs: [
      {
        question: "Why shouldn’t I just eat fast food and sweets to gain weight?",
        answer:
          "Sugary and deep-fried foods spike triglycerides and add visceral belly fat while leaving you tired. Nutrient-dense home foods build real strength and healthy weight.",
      },
      {
        question: "What if I get full after just half a plate?",
        answer:
          "We use 4–5 smaller, nutrient-packed meals plus 1 daily smoothie so you reach your surplus easily without uncomfortable fullness.",
      },
    ],
  },
  {
    slug: "healthy-lifestyle",
    title: "Healthy lifestyle",
    shortDescription:
      "Simple habits for energy, sleep and long-term wellbeing.",
    icon: "🌿",
    tone: "rose",
    eyebrow: "Preventive care · Energy, Gut & Women’s Wellness",
    heroTitle: "Everyday nutrition for better sleep, calmer digestion and steady energy.",
    heroLead:
      "Ideal when you don’t want a strict diet — just a clear, practical rhythm for gut health, immunity, hormonal wellness, postpartum recovery or family nutrition.",
    whoItIsFor: "Fatigue, bloating, busy professionals, postpartum & overall women’s wellness",
    timeline: "4–8 weeks to lock in effortless routines",
    checkIns: "Weekly habit review & seasonal meal ideas",
    kitchenFocus: "Balanced home tiffins, hydration, sleep & gut-friendly staples",
    overview: [
      "Good nutrition isn’t only for managing a diagnosis. Many clients start because they feel sluggish after lunch, sleep lightly or struggle to eat on time during busy workdays.",
      "We simplify your week with easy breakfast templates, gut-friendly fermented staples, hydration cues and balanced plates that support long-term vitality — including women’s wellness across perimenopause, menopause and postpartum recovery.",
    ],
    pillars: [
      {
        title: "Gut & digestion harmony",
        description:
          "Prebiotic fibres, fermented batters, buttermilk and calm meal timings to ease acidity and bloating.",
      },
      {
        title: "All-day energy & focus",
        description:
          "Eliminating mid-afternoon crashes by balancing morning coffee, lunch carbs and afternoon snacks.",
      },
      {
        title: "Sleep & stress nutrition",
        description:
          "Magnesium-rich dinners, caffeine cut-off times and evening routines for deeper rest.",
      },
      {
        title: "Life-stage & family habits",
        description:
          "Support for postpartum recovery, perimenopause/menopause care and practical family meal planning.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast",
        title: "Quick 10-minute weekday start",
        details: "Vegetable pongal or oats upma with boiled egg/sprouts and chutney.",
      },
      {
        time: "Lunch",
        title: "Desk-friendly balanced tiffin",
        details: "Lemon or curd rice paired with rajma/chana sundal and a crunchy veggie box.",
      },
      {
        time: "Evening",
        title: "Light refresher",
        details: "Buttermilk or green tea with mixed seeds and seasonal fruit.",
      },
      {
        time: "Dinner",
        title: "Early, sleep-supporting plate",
        details: "2 soft dosas or chapatis with vegetable kurma/dal at least 2 hours before bed.",
      },
    ],
    included: [
      "Full lifestyle & eating-rhythm audit across weekdays and weekends",
      "Simple 15-minute Indian meal and tiffin ideas",
      "Micronutrient check for vitamin D, B12, iron and calcium",
      "Weekly WhatsApp accountability to keep habits effortless",
    ],
    faqs: [
      {
        question: "Is this program suitable if I have no medical condition?",
        answer:
          "Yes! It’s built specifically for people who want preventive care, better digestion, consistent energy and long-term habits.",
      },
      {
        question: "Can this support postpartum recovery or perimenopause?",
        answer:
          "Absolutely. We tailor protein, calcium, iron and recovery meals to support new mothers as well as women navigating perimenopause and menopause.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
