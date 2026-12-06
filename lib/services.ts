import type { StaticImageData } from "next/image";
import weightLossImg from "@/public/images/services/weight-loss.jpg";
import pcodPcosImg from "@/public/images/services/pcod-pcos.jpg";
import thyroidImg from "@/public/images/services/thyroid.jpg";
import fertilityImg from "@/public/images/services/fertility-conception.jpg";
import periodsImg from "@/public/images/services/periods-hormone-balance.jpg";
import menopauseImg from "@/public/images/services/menopause-care.jpg";
import postpartumImg from "@/public/images/services/postpartum-recovery.jpg";
import wellnessImg from "@/public/images/services/womens-wellness.jpg";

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

export interface ServiceSymptom {
  icon: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  image: StaticImageData;
  imageAlt: string;
  icon: string;
  tone: ServiceTone;
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  whoItIsFor: string;
  timeline: string;
  checkIns: string;
  kitchenFocus: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  symptoms: ServiceSymptom[];
  overview: string[];
  pillars: ServicePillar[];
  sampleDay: SampleMeal[];
  included: string[];
  faqs: ServiceFaq[];
}

export const SITE_URL = "https://dietitiansarath.com";

export const SITE_CONTACT = {
  brand: "Dietitian Sarath",
  title: "Clinical Dietitian & Nutrition Expert",
  credential: "MSc Clinical Nutrition",
  tagline: "Evidence-Based · Practical · Tamil-Friendly · Online Programs",
  whatsappPrimaryUrl: "https://wa.me/916381601975",
  whatsappSecondaryUrl: "https://wa.me/916381612638",
  phonePrimaryDisplay: "+91 6381601975",
  phoneSecondaryDisplay: "+91 6381612638",
  email: "hello@dietitiansarath.com",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    slug: "weight-loss",
    title: "Weight Loss & Fat Loss",
    shortDescription:
      "Sustainable fat loss with everyday Tamil & Indian home meals you can keep eating.",
    image: weightLossImg,
    imageAlt:
      "Colourful Indian nourishment bowl with roasted vegetables, sprouted moong salad, grilled paneer and spiced buttermilk for sustainable fat loss",
    icon: "🥗",
    tone: "rose",
    eyebrow: "Body composition · Sustainable Fat Loss",
    heroTitle:
      "Lose fat steadily without starvation diets, powders or rebound weight.",
    heroLead:
      "Designed for busy workdays and family kitchens — high-satiety, Tamil-friendly Indian meals that protect your strength, hormones, hair and mood.",
    whoItIsFor: "Belly fat, stubborn weight, hormonal weight & desk-job routines",
    seoTitle: "Online Weight Loss & Fat Loss Dietitian | Tamil & Indian Diet Plan",
    seoDescription:
      "Lose fat steadily with Dietitian Sarath (MSc Clinical Nutrition). Personalised Tamil & Indian home-food weight loss plans with daily WhatsApp follow-ups.",
    keywords: [
      "online weight loss dietitian",
      "Tamil weight loss diet plan",
      "Indian fat loss nutritionist",
      "clinical dietitian for belly fat",
      "sustainable weight loss online",
    ],
    symptoms: [
      {
        icon: "⚖️",
        title: "Stubborn Belly Fat",
        description:
          "Desk-job routines and skipped meals often store fat around the waist even when total calories seem low.",
      },
      {
        icon: "🔄",
        title: "Crash-Diet Rebound",
        description:
          "Restrictive diets drop water and muscle quickly, triggering fatigue and rebound weight gain within weeks.",
      },
      {
        icon: "🍫",
        title: "Evening Cravings",
        description:
          "Under-eating protein at breakfast and lunch drives 5 pm sugar cravings and heavy late-night dinners.",
      },
      {
        icon: "🩺",
        title: "Hormonal Weight Gain",
        description:
          "PCOS, thyroid imbalance or high stress make standard calorie-cutting ineffective without metabolic support.",
      },
    ],
    timeline: "Steady 2–3 kg/month fat loss pace",
    checkIns: "Daily WhatsApp & call check-ins",
    kitchenFocus: "High-volume poriyal, everyday protein & zero-guilt swaps",
    overview: [
      "Fast crash diets drop water and muscle for three weeks, then leave you exhausted and heavier a few months later.",
      "We build a moderate, comfortable calorie deficit filled with protein, fibre and familiar Tamil & Indian home flavours — plus practical ways to handle weddings, travel and weekend meals without starting over on Monday.",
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
        details:
          "2 egg omelette with vegetables + 1 toast, or 2 idlis with thick dal sambar and sprouts.",
      },
      {
        time: "Lunch",
        title: "Balanced home meal",
        details:
          "Portioned rice or 2 rotis, 1 bowl curd, generous mixed veg poriyal and grilled fish/soya/dal.",
      },
      {
        time: "Evening",
        title: "Craving-proof 5 pm snack",
        details:
          "Roasted makhana or sundal with tea/coffee instead of fried snacks.",
      },
      {
        time: "Dinner",
        title: "Protein-forward light dinner",
        details:
          "Paneer tikka salad bowl or 2 vegetable dosas with chicken/lentil soup.",
      },
    ],
    included: [
      "Custom calorie and protein targets matched to your height, hormones and activity",
      "Daily inch-loss, weight and habit check-ins",
      "Office tiffin and travel meal options",
      "Maintenance transition plan so weight stays off",
    ],
    faqs: [
      {
        question: "Do I need an intense gym routine to lose weight on this plan?",
        answer:
          "No. Nutrition drives most of fat loss. Daily steps and simple home strength work (20–30 minutes, 3 times a week) are plenty to get great results.",
      },
      {
        question: "Are protein powders or fat-burner supplements required?",
        answer:
          "Never required. We prioritise regular kitchen foods first and only discuss optional supplements if your routine genuinely needs convenience.",
      },
    ],
  },
  {
    slug: "pcod-pcos",
    title: "PCOS / PCOD Management",
    shortDescription:
      "Balance hormones, improve insulin sensitivity and support regular cycles naturally.",
    image: pcodPcosImg,
    imageAlt:
      "Ragi dosa, leafy green poriyal, pomegranate, pumpkin seeds and flaxseeds arranged on ceramic plates for PCOS/PCOD hormonal nutrition",
    icon: "🌸",
    tone: "sun-soft",
    eyebrow: "Hormonal nutrition · PCOS & PCOD Care",
    heroTitle:
      "Support regular cycles and insulin balance without cutting out home food.",
    heroLead:
      "An evidence-based, practical Indian diet plan tailored to your cycle pattern, lab reports, acne, cravings and daily routine.",
    whoItIsFor: "Irregular cycles, insulin resistance, acne, hair fall & fatigue",
    seoTitle: "PCOS & PCOD Dietitian Online | Hormone & Cycle Nutrition Plan",
    seoDescription:
      "Manage PCOS/PCOD naturally with evidence-based Tamil & Indian home meals. Address insulin resistance, irregular periods, acne and weight with daily check-ins.",
    keywords: [
      "PCOS dietitian online",
      "PCOD Indian diet chart",
      "Tamil PCOS nutritionist",
      "insulin resistance PCOS diet",
      "PCOS weight loss and cycle balance",
    ],
    symptoms: [
      {
        icon: "✨",
        title: "Acne & Hair Thinning",
        description:
          "Elevated androgens and insulin resistance can trigger jawline breakouts, facial hair and scalp hair fall.",
      },
      {
        icon: "📅",
        title: "Irregular Periods",
        description:
          "Delayed, missed or unpredictable menstrual cycles signal disrupted ovulation and hormone signalling.",
      },
      {
        icon: "⚖️",
        title: "Midsection Weight Gain",
        description:
          "Insulin resistance makes your body store energy easily and causes post-meal energy crashes.",
      },
      {
        icon: "🌸",
        title: "Fertility & Ovulation",
        description:
          "Balancing blood sugar and inflammation supports regular ovulation and healthier hormone rhythms.",
      },
    ],
    timeline: "12–16 weeks for steady cycle rhythm",
    checkIns: "Daily WhatsApp & call reviews",
    kitchenFocus: "Millets, dal, fermented batters & balanced Tamil plates",
    overview: [
      "PCOD and PCOS are rarely solved by skipping rice or starving through dinner. When meals leave you hungry, stress hormones rise and cravings hit harder.",
      "We structure protein, fibre and healthy fats around the Indian and Tamil-friendly meals you already cook — so blood sugar stays steady, ovulation is supported and energy improves through the day.",
    ],
    pillars: [
      {
        title: "Insulin sensitivity first",
        description:
          "Smart meal pairing with protein and vegetables before carbs to blunt post-meal glucose spikes.",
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
        title: "Clear lab-report tracking",
        description:
          "Practical adjustments around LH/FSH, fasting insulin, HbA1c, vitamin D and B12 levels.",
      },
    ],
    sampleDay: [
      {
        time: "Morning",
        title: "Soaked methi water + protein breakfast",
        details:
          "2 ragi or moong dal dosas with sambar and 1 boiled egg or paneer bhurji.",
      },
      {
        time: "Mid-morning",
        title: "Seasonal fruit + seeds",
        details: "Guava or papaya with soaked almonds and pumpkin seeds.",
      },
      {
        time: "Lunch",
        title: "Balanced home plate",
        details:
          "Hand-pounded rice or phulkas, generous poriyal/kootu, thick dal or fish curry and curd.",
      },
      {
        time: "Dinner",
        title: "Light, early & satisfying",
        details:
          "Vegetable adai or millet khichdi with roasted chana chutney and sautéed greens.",
      },
    ],
    included: [
      "Full evaluation of LH/FSH, fasting insulin, HbA1c, vitamin D and B12 reports",
      "Customised weekly meal chart built around your family kitchen",
      "Craving & eating-out swaps so social meals stay stress-free",
      "Direct WhatsApp guidance with daily check-in support",
    ],
    faqs: [
      {
        question: "Do I have to quit rice, dairy or gluten completely?",
        answer:
          "Usually no. Unless you have a diagnosed intolerance, we adjust portions, meal order and combinations first so your plan feels livable long term.",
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
    title: "Thyroid Health",
    shortDescription:
      "Meals that support metabolism, steady energy, digestion and weight stability.",
    image: thyroidImg,
    imageAlt:
      "Warm ginger-tulsi herbal tea with steamed idlis, yellow moong dal sambar, walnuts and Brazil nuts for thyroid nutrition",
    icon: "🍵",
    tone: "sky",
    eyebrow: "Metabolic care · Hypothyroid & Hashimoto’s",
    heroTitle:
      "Steady energy, calmer digestion and realistic weight control with thyroid care.",
    heroLead:
      "Built around your thyroid medication timing, morning routine and nutrient needs so fatigue and stubborn weight don’t run your week.",
    whoItIsFor: "Hypothyroidism, subclinical thyroid, Hashimoto’s & fatigue",
    seoTitle: "Thyroid Dietitian Online | Hypothyroidism & Hashimoto’s Meal Plan",
    seoDescription:
      "Support thyroid metabolism, energy and steady fat loss with Dietitian Sarath. Medication-safe Indian & Tamil home meals with daily WhatsApp follow-ups.",
    keywords: [
      "thyroid dietitian online",
      "hypothyroidism Indian diet plan",
      "Hashimoto nutritionist India",
      "Tamil thyroid diet chart",
      "thyroid weight loss nutrition",
    ],
    symptoms: [
      {
        icon: "🔋",
        title: "Morning Fatigue & Fog",
        description:
          "Sluggish thyroid conversion leaves you waking up tired even after a full night of sleep.",
      },
      {
        icon: "⚖️",
        title: "Unexplained Weight Gain",
        description:
          "Slowed resting metabolism causes steady weight creep and fluid retention despite eating less.",
      },
      {
        icon: "💇‍♀️",
        title: "Hair Fall & Dry Skin",
        description:
          "Low ferritin, zinc, selenium and thyroid hormone levels weaken hair roots and dry out skin.",
      },
      {
        icon: "🌿",
        title: "Bloating & Constipation",
        description:
          "Slower gut motility in hypothyroidism causes heaviness, gas and sluggish digestion.",
      },
    ],
    timeline: "8–12 weeks for energy & steady weight shift",
    checkIns: "Daily progress & symptom check-ins",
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
        details:
          "Plain warm water after medication; tea/coffee and breakfast 45–60 minutes later.",
      },
      {
        time: "Breakfast",
        title: "Warm, protein-led start",
        details:
          "Idli with sambar and a side of egg whites or roasted gram podi + soaked walnuts.",
      },
      {
        time: "Lunch",
        title: "Steady afternoon energy",
        details:
          "2 chapatis or moderate rice, keerai/greens, dal tadka, curd and cooked vegetables.",
      },
      {
        time: "Dinner",
        title: "Easy-to-digest evening meal",
        details:
          "Vegetable soup with grilled paneer/chicken or moong dal cheela with mint chutney.",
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
    slug: "fertility-conception",
    title: "Fertility & Conception Support",
    shortDescription:
      "Nourish egg quality, ovulation health and nutrient stores while preparing to conceive.",
    image: fertilityImg,
    imageAlt:
      "Saffron-almond milk, pomegranate, avocado with pumpkin seeds, spinach poriyal and sprouted moong salad for fertility nutrition",
    icon: "🌱",
    tone: "lilac",
    eyebrow: "Preconception nutrition · Natural & Assisted Cycles",
    heroTitle:
      "Build stronger nutritional foundations for healthy ovulation and conception.",
    heroLead:
      "Evidence-based preconception nutrition supporting egg quality, uterine health, blood sugar balance and iron/folate stores alongside your gynaecologist’s plan.",
    whoItIsFor: "Natural conception prep, PCOS fertility, IUI/IVF nutrition support",
    seoTitle: "Fertility Nutritionist Online | Preconception & IVF Diet Plan",
    seoDescription:
      "Prepare your body for natural conception or IUI/IVF with clinical preconception nutrition. Egg quality, iron, folate and Indian meal plans by Dietitian Sarath.",
    keywords: [
      "fertility nutritionist online",
      "preconception diet plan India",
      "IVF IUI nutrition support",
      "PCOS fertility dietitian",
      "egg quality Indian diet",
    ],
    symptoms: [
      {
        icon: "🌱",
        title: "3–6 Month Conception Prep",
        description:
          "Targeted nutrition builds iron, folate and antioxidant reserves before you start trying to conceive.",
      },
      {
        icon: "🥚",
        title: "Egg Quality & Ovulation",
        description:
          "Anti-inflammatory Indian meals and steady blood sugar support healthier egg maturation and luteal health.",
      },
      {
        icon: "🧪",
        title: "Nutrient & Lab Gaps",
        description:
          "Correcting low ferritin, vitamin D, B12 and borderline glucose creates a stronger foundation for pregnancy.",
      },
      {
        icon: "🩺",
        title: "IUI & IVF Nutrition Support",
        description:
          "Gentle, protein-rich meal plans tailored to support your body alongside clinical fertility treatments.",
      },
    ],
    timeline: "12+ weeks aligned with egg maturation cycle",
    checkIns: "Daily WhatsApp & cycle-phase check-ins",
    kitchenFocus: "Folate, omega-3, antioxidants, iron & warm home foods",
    overview: [
      "Preparing for pregnancy starts months before conception. Nutrient deficiencies, insulin spikes, low thyroid reserve or chronic inflammation can quietly affect cycle quality.",
      "We strengthen your key micronutrients — folate, B12, vitamin D, iron, zinc and omega-3s — using practical, Tamil-friendly home cooking without overwhelming supplement lists.",
    ],
    pillars: [
      {
        title: "Ovulation & blood-sugar steadiness",
        description:
          "Balanced low-GI meals that support healthy insulin and androgen levels during conception prep.",
      },
      {
        title: "Egg-quality antioxidants",
        description:
          "Colourful vegetables, pomegranate, nuts, seeds and anti-inflammatory spices in everyday meals.",
      },
      {
        title: "Preconception lab optimisation",
        description:
          "Food-first support for haemoglobin, ferritin, vitamin D, B12 and thyroid markers.",
      },
      {
        title: "Gentle, stress-free weight balance",
        description:
          "Healthy fat or lean-mass adjustments without extreme dieting that could disrupt ovulation.",
      },
    ],
    sampleDay: [
      {
        time: "Morning",
        title: "Warm, antioxidant-rich start",
        details:
          "Soaked almonds, walnuts and dates with vegetable omelette or ragi-moong dosa.",
      },
      {
        time: "Mid-morning",
        title: "Folate & vitamin C pairing",
        details:
          "Fresh pomegranate or orange with sprouted green gram sundal.",
      },
      {
        time: "Lunch",
        title: "Iron & protein home thali",
        details:
          "Hand-pounded rice, murungai keerai/spinach poriyal, thick dal or fish curry and curd.",
      },
      {
        time: "Dinner",
        title: "Calm, mineral-rich evening",
        details:
          "2 chapatis with paneer or chana curry and sautéed vegetables.",
      },
    ],
    included: [
      "Preconception blood work review (CBC, ferritin, thyroid, HbA1c, vitamin D, B12)",
      "Cycle-friendly nutrition tailored for natural conception or fertility treatment",
      "Partner nutrition tips on request for overall family readiness",
      "Direct WhatsApp guidance across every cycle",
    ],
    faqs: [
      {
        question: "When should I start nutrition support before trying to conceive?",
        answer:
          "Starting 3 months ahead is ideal because egg quality and nutrient stores respond well over a 90-day window, though positive habits help at any stage.",
      },
      {
        question: "Can I follow this alongside IUI or IVF treatment?",
        answer:
          "Yes. Our food plans stay completely aligned with your fertility specialist’s medications and clinic schedule.",
      },
    ],
  },
  {
    slug: "periods-hormone-balance",
    title: "Periods & Hormone Balance",
    shortDescription:
      "Ease PMS, cramps, mood swings and irregular cycles through cycle-synced meals.",
    image: periodsImg,
    imageAlt:
      "Sesame-jaggery laddoos, flaxseeds, sunflower seeds, beetroot poriyal, ragi kanji and ginger tea for periods and hormone balance",
    icon: "🌺",
    tone: "mint",
    eyebrow: "Cycle health · PMS, Cramps & Irregularity",
    heroTitle:
      "Calmer periods, less bloating and steadier moods across your monthly cycle.",
    heroLead:
      "Practical nutrition that supports hormone clearance, magnesium and iron replenishment, and smoother follicular and luteal transitions.",
    whoItIsFor: "PMS, painful cramps, heavy/scanty flow, late cycles & fatigue",
    seoTitle: "Period & Hormone Balance Dietitian | PMS & Cycle Health Plan",
    seoDescription:
      "Ease PMS, period cramps, mood swings and irregular flow with cycle-aligned Tamil & Indian nutrition and daily follow-ups by Dietitian Sarath.",
    keywords: [
      "hormone balance dietitian online",
      "PMS and period cramps diet",
      "irregular periods Indian diet",
      "cycle syncing nutrition India",
      "women hormone nutritionist",
    ],
    symptoms: [
      {
        icon: "😣",
        title: "Painful Cramps & Bloating",
        description:
          "Inflammatory foods and nutrient gaps heighten prostaglandin cramps and period-week water retention.",
      },
      {
        icon: "🌙",
        title: "PMS & Mood Swings",
        description:
          "Blood sugar dips before your period worsen irritability, headaches, anxiety and breast tenderness.",
      },
      {
        icon: "📅",
        title: "Unpredictable Flow",
        description:
          "Late cycles, spotting or heavy flow often improve when iron, magnesium and hormone clearance are supported.",
      },
      {
        icon: "⚡",
        title: "Cycle-Week Fatigue",
        description:
          "Adjusting carbs, iron and hydration across your cycle keeps afternoon energy steady.",
      },
    ],
    timeline: "2–3 menstrual cycles for calmer symptoms",
    checkIns: "Daily check-ins matched to your cycle phase",
    kitchenFocus: "Iron, magnesium, sesame, seeds, ginger & anti-inflammatory spices",
    overview: [
      "Painful cramps, pre-period sugar cravings, breast tenderness and mid-month energy crashes are signals — not something you simply have to put up with.",
      "By aligning blood sugar, gut elimination and targeted minerals (iron, magnesium, B6 and omega-3s) through the month, your body handles hormonal shifts far more smoothly.",
    ],
    pillars: [
      {
        title: "PMS & craving relief",
        description:
          "Smart complex carbs and magnesium-rich snacks in the luteal week to curb irritability and sweet cravings.",
      },
      {
        title: "Anti-inflammatory cramp support",
        description:
          "Warm ginger, turmeric, omega-3s and hydration habits before and during your flow.",
      },
      {
        title: "Iron & stamina recovery",
        description:
          "Bioavailable iron paired with vitamin C so energy doesn’t crash after your period.",
      },
      {
        title: "Gut & oestrogen clearance",
        description:
          "Daily fibre, greens and fermented staples to prevent cycle-related constipation and bloating.",
      },
    ],
    sampleDay: [
      {
        time: "Morning",
        title: "Gentle, warming start",
        details:
          "Warm ginger-jeera tea with ragi kanji or vegetable pongal and 1 boiled egg/sprouts.",
      },
      {
        time: "Mid-morning",
        title: "Mineral-rich snack",
        details:
          "1 sesame-jaggery laddoo with pumpkin and sunflower seeds.",
      },
      {
        time: "Lunch",
        title: "Iron & fibre balance",
        details:
          "Rice or millet with beetroot/greens poriyal, sambar, lemon rasam and curd.",
      },
      {
        time: "Dinner",
        title: "Light, bloat-free evening",
        details:
          "2 soft moong dal dosas with coconut-coriander chutney and sautéed veggies.",
      },
    ],
    included: [
      "Cycle-symptom tracking alongside your weekly diet chart",
      "Simple luteal-week snack swaps for cravings and mood dips",
      "Iron, B12 and vitamin D evaluation from your blood reports",
      "WhatsApp support during tough PMS or period days",
    ],
    faqs: [
      {
        question: "Do I need to do complicated seed-cycling rules every day?",
        answer:
          "No. If seeds suit you, we keep them effortless (1 spoon in curd or breakfast); the bigger win is steady blood sugar, iron and sleep.",
      },
      {
        question: "Will this help if my periods come only once in 45–60 days?",
        answer:
          "Yes. We identify whether stress, under-eating, thyroid or insulin resistance is delaying ovulation and build a targeted plan around that root cause.",
      },
    ],
  },
  {
    slug: "menopause-care",
    title: "Menopause / Perimenopause Care",
    shortDescription:
      "Navigate hot flashes, sleep shifts, bone strength and midlife weight comfortably.",
    image: menopauseImg,
    imageAlt:
      "Ragi idiyappam, sautéed moringa drumstick leaves, sesame chutney, homemade curd, soaked figs and walnuts for menopause nutrition",
    icon: "🍃",
    tone: "rose",
    eyebrow: "Midlife care · Perimenopause & Menopause",
    heroTitle:
      "Protect your bones, sleep and waistline through perimenopause and menopause.",
    heroLead:
      "Thoughtful midlife nutrition tailored for women in their 40s and 50s — calming hot flashes, supporting muscle mass and keeping energy high.",
    whoItIsFor: "Hot flashes, belly fat shift, joint stiffness, brain fog & poor sleep",
    seoTitle: "Menopause & Perimenopause Dietitian | Hormone & Bone Health Plan",
    seoDescription:
      "Navigate perimenopause and menopause with Indian nutrition for hot flashes, belly fat, bone density, muscle strength and better sleep.",
    keywords: [
      "menopause dietitian online",
      "perimenopause Indian diet plan",
      "menopause belly fat nutrition",
      "hot flashes diet India",
      "bone health nutrition for women",
    ],
    symptoms: [
      {
        icon: "🔥",
        title: "Hot Flashes & Night Sweats",
        description:
          "Stabilising blood sugar and reducing evening triggers helps calm sudden heat waves and broken sleep.",
      },
      {
        icon: "⚖️",
        title: "Midsection Weight Shift",
        description:
          "Declining oestrogen shifts fat storage to the waist unless protein and resistance habits are prioritised.",
      },
      {
        icon: "🦴",
        title: "Joint Stiffness & Bone Health",
        description:
          "Calcium, vitamin D and anti-inflammatory fats protect bone density and ease morning joint aches.",
      },
      {
        icon: "🧠",
        title: "Brain Fog & Tiredness",
        description:
          "Steady B-vitamins, omega-3s and hydration sharpen focus and lift afternoon energy dips.",
      },
    ],
    timeline: "8–12 weeks for sleep, energy & waist balance",
    checkIns: "Daily WhatsApp & call reviews",
    kitchenFocus: "Calcium, protein, phytoestrogens, moringa & ragi staples",
    overview: [
      "During perimenopause and menopause, declining oestrogen changes how your body stores fat, recovers from stress and protects bone density. Diets that worked at 28 suddenly stop working at 45.",
      "We raise protein cleanly, build natural calcium and phytoestrogen-rich Tamil foods (like ragi, sesame, soy/legumes and drumstick leaves) into your meals, and steady evening blood sugar for deeper sleep.",
    ],
    pillars: [
      {
        title: "Bone & joint protection",
        description:
          "Daily calcium, vitamin D, vitamin K and protein targets from familiar kitchen foods.",
      },
      {
        title: "Hot-flash & sleep triggers",
        description:
          "Adjusting evening caffeine, spicy dinners and late meals to reduce night sweats and waking.",
      },
      {
        title: "Midlife metabolism & muscle",
        description:
          "Protein distribution + gentle strength habits to prevent mid-section weight gain.",
      },
      {
        title: "Heart & lipid protection",
        description:
          "Soluble fibre, healthy fats and balanced carbs as cholesterol and blood pressure shift.",
      },
    ],
    sampleDay: [
      {
        time: "Morning",
        title: "Calcium & protein breakfast",
        details:
          "Ragi idiyappam or ragi dosa with sesame chutney and egg whites or moong dal.",
      },
      {
        time: "Mid-morning",
        title: "Phytoestrogen & omega-3 bite",
        details:
          "Soaked walnuts, figs and a small bowl of papaya or guava.",
      },
      {
        time: "Lunch",
        title: "Moringa & whole-grain thali",
        details:
          "Moderate rice or 2 rotis, drumstick-leaf poriyal, dal/fish curry and homemade curd.",
      },
      {
        time: "Dinner",
        title: "Cool, sleep-friendly plate",
        details:
          "Vegetable millet khichdi or phulkas with palak paneer at least 2 hours before bed.",
      },
    ],
    included: [
      "Review of lipid profile, blood sugar, thyroid, vitamin D, calcium and B12",
      "Practical protein & calcium checklist for Indian vegetarian/non-veg kitchens",
      "Simple strength & mobility pairing tips for midlife vitality",
      "Daily WhatsApp check-ins and adjustments",
    ],
    faqs: [
      {
        question: "Why am I gaining belly weight even though I eat less now?",
        answer:
          "Lower oestrogen and subtle muscle loss reduce daily calorie burn and increase stress-cortisol sensitivity. Raising protein and balancing meal timing helps reverse that without starving.",
      },
      {
        question: "Is soya or flaxseed safe during menopause?",
        answer:
          "Moderate whole-food servings like tofu, soya chunks or ground flaxseeds are generally safe and helpful for many women, unless advised otherwise by your doctor.",
      },
    ],
  },
  {
    slug: "postpartum-recovery",
    title: "Postpartum Recovery",
    shortDescription:
      "Restore strength, support lactation and rebuild energy after childbirth.",
    image: postpartumImg,
    imageAlt:
      "Traditional South Indian postpartum recovery spread with garlic pepper rasam, steamed rice, moong dal, ghee and almond-jaggery balls",
    icon: "🤱",
    tone: "sun-soft",
    eyebrow: "New-mother care · Recovery & Lactation Nutrition",
    heroTitle:
      "Heal well, nourish your baby and regain strength without extreme postpartum dieting.",
    heroLead:
      "Warm, traditional South Indian recovery wisdom blended with evidence-based clinical nutrition for new mothers — whether breastfeeding or rebuilding energy.",
    whoItIsFor: "New mothers (0–24 months postpartum), lactation, fatigue & gentle weight loss",
    seoTitle: "Postpartum & Lactation Dietitian | Recovery & Gentle Fat Loss",
    seoDescription:
      "Nourish postpartum recovery, steady milk supply and gentle weight loss with practical Tamil & Indian home meals tailored for busy new mothers.",
    keywords: [
      "postpartum dietitian online",
      "lactation nutritionist India",
      "post delivery weight loss Indian diet",
      "Tamil postpartum food plan",
      "new mom recovery nutrition",
    ],
    symptoms: [
      {
        icon: "🤱",
        title: "Post-Delivery Exhaustion",
        description:
          "Rebuilding iron, calcium and protein stores helps restore energy after normal or C-section delivery.",
      },
      {
        icon: "🥛",
        title: "Steady Lactation Support",
        description:
          "Nourishing traditional foods and hydration support breastmilk supply without excess ghee or sugar overload.",
      },
      {
        icon: "⚖️",
        title: "Gentle, Milk-Safe Fat Loss",
        description:
          "Gradual fat loss paced safely so your milk supply, hair and recovery stay protected.",
      },
      {
        icon: "⏱️",
        title: "Zero-Stress Mom Meals",
        description:
          "Quick 10-minute Indian meals and family-pot swaps designed for mothers caring for a newborn.",
      },
    ],
    timeline: "6–12 weeks for stamina, recovery & steady balance",
    checkIns: "Flexible daily WhatsApp check-ins for busy new moms",
    kitchenFocus: "Easy-digest proteins, warm rasam, dal, methi, nuts & iron",
    overview: [
      "Between broken sleep and feeding schedules, new mothers are often pushed toward either heavy ghee-laden sweets all day or sudden crash dieting to drop baby weight.",
      "Neither serves you well. We honour gentle traditional recovery foods while ensuring adequate protein, iron, calcium, fluids and balanced calories — supporting milk supply first and gradual, healthy fat loss when your body is ready.",
    ],
    pillars: [
      {
        title: "Tissue healing & stamina",
        description:
          "Gentle, easy-to-digest proteins, iron and vitamin C to rebuild blood stores after delivery.",
      },
      {
        title: "Lactation-safe nourishment",
        description:
          "Galactagogue-rich kitchen staples (methi, garlic, oats, moringa, milk/curd) and smart hydration cues.",
      },
      {
        title: "Gradual, safe weight recovery",
        description:
          "No milk-dipping crash diets — gentle portion balance timed to your postpartum stage.",
      },
      {
        title: "Zero-stress prep for tired days",
        description:
          "One-hand snacks and simple family-pot meals that work on 4-hour sleep nights.",
      },
    ],
    sampleDay: [
      {
        time: "Morning",
        title: "Warm, comforting start",
        details:
          "Oats or ragi porridge with soaked almonds + 2 soft idlis with sambar or boiled eggs.",
      },
      {
        time: "Mid-morning",
        title: "One-hand lactation snack",
        details:
          "Dry-ginger almond-jaggery ball with a glass of warm milk or jeera water.",
      },
      {
        time: "Lunch",
        title: "Restorative South Indian meal",
        details:
          "Soft rice with moong dal and 1 tsp ghee, garlic-pepper rasam, keerai and paneer/fish.",
      },
      {
        time: "Dinner",
        title: "Gentle evening nourishment",
        details:
          "Vegetable khichdi or 2 phulkas with light dal/chicken stew and warm milk later if hungry.",
      },
    ],
    included: [
      "Stage-specific plan tailored for vaginal or C-section recovery",
      "Postpartum haemoglobin, thyroid, vitamin D and calcium review",
      "Nursing-friendly hydration and snack planner",
      "Flexible WhatsApp support that fits around baby’s schedule",
    ],
    faqs: [
      {
        question: "Can I lose pregnancy weight while breastfeeding?",
        answer:
          "Yes — gently and safely, once your feeding rhythm is established. We avoid steep deficits so your energy and milk supply stay protected.",
      },
      {
        question: "What if I delivered over a year ago and still feel depleted?",
        answer:
          "Postpartum nutrient depletion can linger for years. We test for iron, B12, vitamin D and thyroid gaps and rebuild your stamina step by step.",
      },
    ],
  },
  {
    slug: "womens-wellness",
    title: "Overall Women’s Wellness",
    shortDescription:
      "Practical everyday nutrition for energy, gut health, immunity and long-term vitality.",
    image: wellnessImg,
    imageAlt:
      "Tamil-friendly women's wellness meal spread with vegetable millet pongal, spiced buttermilk, fresh guava, papaya, sundal and greens poriyal",
    icon: "🌿",
    tone: "sky",
    eyebrow: "Preventive care · Everyday Women’s Health",
    heroTitle:
      "Feel energetic through workdays, sleep deeper and keep your gut calm every day.",
    heroLead:
      "Ideal when you don’t want a strict medical diet — just an evidence-based, Tamil-friendly rhythm for digestion, hair/skin health, immunity and lifelong wellbeing.",
    whoItIsFor: "Fatigue, bloating, hair fall, busy professionals & preventive care",
    seoTitle: "Women’s Wellness Dietitian Online | Energy, Gut & Hair Nutrition",
    seoDescription:
      "Fix daily fatigue, bloating, hair fall and nutrient gaps with practical Indian & Tamil home-food plans and daily follow-ups by Dietitian Sarath.",
    keywords: [
      "women wellness dietitian online",
      "nutritionist for hair fall and fatigue",
      "gut health Indian diet plan",
      "working women diet chart India",
      "preventive clinical nutrition",
    ],
    symptoms: [
      {
        icon: "🔋",
        title: "Constant Tiredness",
        description:
          "Waking up drained despite 7–8 hours of sleep often points to low iron, B12 or skipped morning protein.",
      },
      {
        icon: "🌿",
        title: "Bloating & Acidity",
        description:
          "Long gaps between meals and heavy dinners trigger evening gas, reflux and sluggish digestion.",
      },
      {
        icon: "💇‍♀️",
        title: "Hair Fall & Dull Skin",
        description:
          "Targeted protein, ferritin and vitamin D nutrition strengthens hair and restores skin glow.",
      },
      {
        icon: "💼",
        title: "Busy Workday Habits",
        description:
          "Simple tiffin, office-snack and meal-timing routines that fit seamlessly into packed schedules.",
      },
    ],
    timeline: "4–8 weeks to lock in effortless habits",
    checkIns: "Daily habit review & seasonal meal ideas",
    kitchenFocus: "Balanced home tiffins, chaas, millets, greens & hydration",
    overview: [
      "Good nutrition isn’t only for managing a diagnosis. Many women reach out because they feel sleepy after lunch, struggle with acidity and bloating, notice hair thinning or simply skip meals during busy workdays.",
      "We simplify your week with realistic breakfast templates, gut-friendly fermented staples, micronutrient boosts and balanced family plates that keep you feeling strong year-round.",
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
        title: "Hair, skin & micronutrient strength",
        description:
          "Food-first coverage of iron, zinc, protein, vitamin D and B12 often missed in rushed routines.",
      },
      {
        title: "Simple Tamil-friendly templates",
        description:
          "15-minute weekday breakfasts and desk-ready lunch boxes without exotic ingredients.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast",
        title: "Quick 10-minute weekday start",
        details:
          "Vegetable millet pongal or oats upma with boiled egg/sprouts and chutney.",
      },
      {
        time: "Lunch",
        title: "Desk-friendly balanced tiffin",
        details:
          "Lemon or curd rice paired with rajma/chana sundal and a crunchy veggie box.",
      },
      {
        time: "Evening",
        title: "Light refresher",
        details:
          "Spiced buttermilk with curry leaves, mixed seeds and guava/papaya.",
      },
      {
        time: "Dinner",
        title: "Early, sleep-supporting plate",
        details:
          "2 soft dosas or chapatis with vegetable kurma/dal at least 2 hours before bed.",
      },
    ],
    included: [
      "Full lifestyle & eating-rhythm audit across weekdays and weekends",
      "Simple 15-minute Tamil & Indian meal and tiffin ideas",
      "Micronutrient check for vitamin D, B12, iron and calcium",
      "Daily WhatsApp accountability to keep habits effortless",
    ],
    faqs: [
      {
        question: "Is this program suitable if I have no diagnosed condition?",
        answer:
          "Yes! It’s built specifically for women who want preventive care, better digestion, consistent energy and sustainable everyday habits.",
      },
      {
        question: "Will the meal plan work if I cook for my whole family?",
        answer:
          "Absolutely. Every suggestion uses regular Indian kitchen ingredients so you never feel isolated at the dining table.",
      },
    ],
  },
  {
    slug: "fatty-liver",
    title: "Fatty Liver & Metabolic Care",
    shortDescription:
      "Reverse Grade 1–2 fatty liver and calm triglycerides with everyday Tamil & Indian home meals.",
    image: weightLossImg,
    imageAlt:
      "Wholesome Indian home-cooked meal bowl with fibre-rich vegetables, sprouts and protein for fatty liver recovery",
    icon: "🌿",
    tone: "mint",
    eyebrow: "Liver & Lipid Health · Clinical Nutrition",
    heroTitle:
      "Support liver recovery and lower triglycerides without extreme fasting.",
    heroLead:
      "Targeted Tamil & Indian home-food planning that reduces hepatic fat, improves insulin sensitivity and eases bloating, fatigue and elevated SGPT/SGOT.",
    whoItIsFor:
      "Grade 1 & Grade 2 fatty liver (MASLD/NAFLD), high triglycerides & central weight",
    timeline: "Measurable scan & liver-enzyme improvements in 8–12 weeks",
    checkIns: "Daily WhatsApp & call check-ins",
    kitchenFocus:
      "Low-refined-carb swaps, anti-inflammatory spices & steady protein",
    seoTitle:
      "Fatty Liver Dietitian Online | Tamil & Indian Diet Plan for NAFLD",
    seoDescription:
      "Reverse Grade 1–2 fatty liver with Dietitian Sarath (MSc Clinical Nutrition). Practical Tamil & Indian home-food nutrition with daily WhatsApp follow-ups.",
    keywords: [
      "fatty liver dietitian online",
      "Tamil fatty liver diet plan",
      "NAFLD Indian diet chart",
      "reduce SGPT SGOT naturally",
      "high triglycerides nutritionist",
    ],
    symptoms: [
      {
        icon: "🩺",
        title: "Grade 1 or 2 Fatty Liver",
        description:
          "Ultrasound findings or elevated SGPT/SGOT enzymes driven by visceral fat and insulin resistance.",
      },
      {
        icon: "📈",
        title: "High Triglycerides & Cholesterol",
        description:
          "Refined carbs, late dinners and sugary beverages quietly push triglycerides up even on vegetarian diets.",
      },
      {
        icon: "😮‍💨",
        title: "Post-Meal Heaviness & Fatigue",
        description:
          "Sluggish digestion, right-side fullness and afternoon tiredness from overloaded liver metabolism.",
      },
      {
        icon: "⚖️",
        title: "Central Belly Weight",
        description:
          "Stubborn midsection fat linked to sedentary desk work, stress and irregular meal timings.",
      },
    ],
    overview: [
      "Fatty liver rarely comes from eating dietary fat alone — it is most often driven by excess refined carbohydrates, hidden sugars, irregular meal timings and insulin resistance.",
      "We structure balanced, liver-friendly Tamil & Indian meals with controlled portions of rice or millets, adequate protein, bitter and green vegetables, and early light dinners so your liver can clear stored fat steadily.",
    ],
    pillars: [
      {
        title: "Refined-carb & fructose reset",
        description:
          "Practical swaps for white rice overload, bakery snacks, fruit juices and sweetened tea/coffee without feeling deprived.",
      },
      {
        title: "Liver-supportive protein & fibre",
        description:
          "Pairing dal, paneer, curd, eggs or lean fish with high-fibre poriyal and keerai to reduce liver fat accumulation.",
      },
      {
        title: "Triglyceride & SGPT/SGOT tracking",
        description:
          "Plan adjustments aligned with your ultrasound, lipid profile, fasting insulin and liver function tests.",
      },
      {
        title: "Early dinner & gut rhythm",
        description:
          "Gentle evening meal timing and hydration habits that reduce overnight metabolic load.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast",
        title: "Light, high-fibre start",
        details:
          "2 ragi or moong-dal adai with pudina chutney and 1 boiled egg or sprouted green gram.",
      },
      {
        time: "Lunch",
        title: "Liver-friendly Tamil plate",
        details:
          "Measured hand-pounded or parboiled rice with keerai kootu, cluster beans poriyal and grilled fish/paneer.",
      },
      {
        time: "Evening",
        title: "Antioxidant refresher",
        details:
          "Unsweetened green tea or spiced buttermilk with a handful of soaked walnuts and guava.",
      },
      {
        time: "Dinner",
        title: "Early, low-load meal",
        details:
          "2 phulkas or vegetable soup with bottle-gourd sambar and sauteed tofu/mushroom before 8 pm.",
      },
    ],
    included: [
      "Detailed review of LFT (SGPT/SGOT), lipid profile, ultrasound & fasting insulin",
      "Weekly Tamil & Indian home-food meal structure with oil & portion guidance",
      "Clear eating-out, festival and travel swaps to protect liver progress",
      "Daily WhatsApp follow-ups to keep meal timings and cravings on track",
    ],
    faqs: [
      {
        question: "Can Grade 1 or Grade 2 fatty liver be reversed with diet?",
        answer:
          "Yes, in many cases early-stage non-alcoholic fatty liver responds very well to steady 5–7% weight loss, reduced refined carbs/sugars and consistent protein and fibre intake.",
      },
      {
        question: "Do I have to stop eating rice completely for fatty liver?",
        answer:
          "No. We right-size rice portions, pair them with plenty of vegetables and protein, and balance them with millets or chapati depending on your blood markers.",
      },
    ],
  },
  {
    slug: "diabetes-care",
    title: "Diabetes & Blood Sugar Care",
    shortDescription:
      "Steady HbA1c, fasting sugar and post-meal energy with smart Tamil & Indian food pairings.",
    image: thyroidImg,
    imageAlt:
      "Balanced South Indian blood-sugar-friendly meal plate with fibre-rich vegetables, protein and whole-grain staples",
    icon: "🩸",
    tone: "sky",
    eyebrow: "Glycaemic Balance · Type 2 & Prediabetes",
    heroTitle:
      "Keep blood sugars steady and lower HbA1c without giving up home food.",
    heroLead:
      "Evidence-based medical nutrition therapy for Type 2 diabetes, prediabetes and insulin resistance — built around smart carb-protein-fibre pairing and daily follow-ups.",
    whoItIsFor:
      "Type 2 diabetes, prediabetes, borderline HbA1c & post-meal sugar spikes",
    timeline: "Steadier daily readings in 2–4 weeks; HbA1c review at 3 months",
    checkIns: "Daily WhatsApp & call check-ins",
    kitchenFocus:
      "Low-GI Tamil staples, carb sequencing & balanced evening snacks",
    seoTitle:
      "Diabetes Dietitian Online | Tamil & Indian Diet Plan for Blood Sugar & HbA1c",
    seoDescription:
      "Manage Type 2 diabetes and prediabetes with Dietitian Sarath (MSc Clinical Nutrition). Practical Tamil & Indian home-food plans to steady HbA1c and energy.",
    keywords: [
      "diabetes dietitian online",
      "Tamil diabetic diet plan",
      "Indian diet chart for HbA1c",
      "prediabetes nutritionist India",
      "blood sugar control home food",
    ],
    symptoms: [
      {
        icon: "📊",
        title: "High Fasting or HbA1c",
        description:
          "Elevated morning sugars or rising HbA1c despite cutting out sweets and trying smaller portions.",
      },
      {
        icon: "😴",
        title: "Post-Lunch Sugar Crashes",
        description:
          "Heavy sleepiness after rice-based lunches followed by intense 4 pm hunger and irritability.",
      },
      {
        icon: "🌙",
        title: "Late-Night Cravings & Dawn Spikes",
        description:
          "Unbalanced dinners or skipped evening snacks triggering overnight glucose swings.",
      },
      {
        icon: "💊",
        title: "Medication-Aligned Meal Timing",
        description:
          "Needing predictable carb distribution that works safely alongside your doctor’s prescribed medicines.",
      },
    ],
    overview: [
      "Managing diabetes doesn’t mean eating bland, boiled food or living in fear of every grain of rice or fruit.",
      "By changing food order (fibre and protein before carbs), balancing South Indian breakfasts like idli or dosa with sambar and egg/paneer, and timing snacks properly, we flatten post-meal glucose spikes and support steady HbA1c reduction.",
    ],
    pillars: [
      {
        title: "Smart carb & fibre sequencing",
        description:
          "Starting meals with salad or poriyal and protein so glucose enters your bloodstream gradually.",
      },
      {
        title: "Low-GI South Indian staples",
        description:
          "Using millets, hand-pounded rice, pesarattu, sundal and dal-rich batters in realistic family portions.",
      },
      {
        title: "Doctor & medication alignment",
        description:
          "Meal timings structured safely around your prescribed oral medications or insulin, avoiding low-sugar dips.",
      },
      {
        title: "Real-world sugar logging",
        description:
          "Reviewing fasting and post-prandial readings on WhatsApp so we fine-tune meals that spike you.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast",
        title: "Glycaemic-steady morning",
        details:
          "2 pesarattu or millet dosas with thick vegetable sambar and 1 boiled egg or 50 g paneer bhurji.",
      },
      {
        time: "Lunch",
        title: "Balanced carb-controlled plate",
        details:
          "Cucumber-carrot salad first, then 1 cup parboiled/red rice with dal, ladies-finger poriyal and curd.",
      },
      {
        time: "Evening",
        title: "Spike-free snack",
        details:
          "Roasted chana or black-chana sundal with unsweetened filter coffee/tea and 1 small guava.",
      },
      {
        time: "Dinner",
        title: "Light, overnight-steady meal",
        details:
          "2 multigrain chapatis or vegetable ragi upma with ridge-gourd kootu and grilled tofu/chicken.",
      },
    ],
    included: [
      "Review of HbA1c, fasting/PP blood sugar, lipid profile & kidney markers",
      "Customised Tamil & Indian diabetic meal chart with fruit & snack rules",
      "Glucose-friendly eating-out, travel and festival guidance",
      "Daily WhatsApp check-ins to adjust meals based on your sugar readings",
    ],
    faqs: [
      {
        question: "Will I have to stop eating idli, dosa or rice?",
        answer:
          "No. We teach you how to pair idli, dosa or measured rice with fibre and protein so your blood sugar stays steady without giving up traditional meals.",
      },
      {
        question: "Can I eat fruits if I have diabetes or prediabetes?",
        answer:
          "Yes, whole low-to-moderate GI fruits like guava, apple, papaya and berries can be included in the right portion and timing — paired with nuts or seeds rather than as juice.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
