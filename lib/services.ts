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
      "Steady fat loss with everyday Tamil & Indian home meals, set eating times and daily follow-ups.",
    image: weightLossImg,
    imageAlt:
      "Colourful Indian nourishment bowl with roasted vegetables, sprouted moong salad, grilled paneer and spiced buttermilk for sustainable fat loss",
    icon: "🥗",
    tone: "rose",
    eyebrow: "Body composition · Sustainable Fat Loss",
    heroTitle:
      "Lose fat steadily with home food, fixed meal times and daily support.",
    heroLead:
      "A personalised Tamil & Indian diet chart that fits your family kitchen and work routine, with daily follow-ups so you adjust quickly instead of waiting weeks.",
    whoItIsFor: "Belly fat, stubborn weight, desk-job routines & post-festival weight gain",
    seoTitle: "Online Weight Loss & Fat Loss Dietitian | Tamil & Indian Diet Plan",
    seoDescription:
      "Lose fat steadily with Dietitian Sarath (MSc Clinical Nutrition). Personalised Tamil & Indian home-food weight loss plans with meal timings and daily WhatsApp follow-ups.",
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
          "Long sitting hours, skipped breakfasts and heavy late dinners often settle as fat around the waist.",
      },
      {
        icon: "🔄",
        title: "Weight That Keeps Returning",
        description:
          "Very strict diets are hard to follow, so the weight tends to come back once normal eating resumes.",
      },
      {
        icon: "🍫",
        title: "Evening Cravings",
        description:
          "Light breakfasts and lunches leave you hungry by 5 pm, which leads to snacking and large dinners.",
      },
      {
        icon: "⏰",
        title: "Irregular Meal Times",
        description:
          "Eating at random times through the day makes hunger harder to control and portions harder to judge.",
      },
    ],
    timeline: "A steady, healthy pace of about 2–3 kg per month",
    checkIns: "Daily WhatsApp follow-ups",
    kitchenFocus: "High-volume poriyal, protein at every meal & fixed eating times",
    overview: [
      "Very low-calorie diets are hard to keep up with. Most people finish them tired, hungry and fed up, and the weight returns.",
      "We build a comfortable eating pattern from the food you already cook: balanced plates, regular meal times and an evening snack that keeps cravings calm. Daily follow-ups help you handle weddings, travel and weekends without starting over on Monday.",
    ],
    pillars: [
      {
        title: "Balanced plates",
        description:
          "Protein, vegetables and a measured portion of rice or chapati at every main meal, so you stay full for longer.",
      },
      {
        title: "Set eating times",
        description:
          "A simple daily schedule for breakfast, lunch, evening snack and an early dinner that suits your workday.",
      },
      {
        title: "One kitchen for the family",
        description:
          "Everyone eats the same meal. Only your portions and plating change, so you never cook two menus.",
      },
      {
        title: "Weekend & eating-out guide",
        description:
          "Simple rules for biriyani, restaurant dinners and celebrations so one meal never undoes your week.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast · 8:00 am",
        title: "Filling, protein-rich start",
        details:
          "2 idlis with thick dal sambar and sprouts, or a vegetable omelette with 1 toast.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Balanced home plate",
        details:
          "Measured rice or 2 rotis, a bowl of curd, a generous vegetable poriyal and dal, egg or fish.",
      },
      {
        time: "Evening · 5:00 pm",
        title: "Craving-proof snack",
        details:
          "Sundal, roasted makhana or fruit with your usual tea or coffee instead of fried snacks.",
      },
      {
        time: "Dinner · by 8:00 pm",
        title: "Light, protein-forward dinner",
        details:
          "2 vegetable dosas with a bowl of dal or chicken soup, or a paneer salad bowl.",
      },
    ],
    included: [
      "Personalised Tamil & Indian diet chart with portions and eating times",
      "Daily WhatsApp follow-ups with quick meal swaps and feedback",
      "Office tiffin and travel meal options",
      "Weekend and eating-out guidance",
      "A maintenance plan so the weight stays off after the program",
    ],
    faqs: [
      {
        question: "Do I need a hard gym routine to lose weight on this plan?",
        answer:
          "No. Most of the change comes from what you eat and when. Daily walking and a few simple home exercises are a helpful bonus, not a requirement.",
      },
      {
        question: "Do I need to buy special products or expensive ingredients?",
        answer:
          "No. Everything in your plan comes from a regular Indian kitchen and a local market.",
      },
    ],
  },
  {
    slug: "pcod-pcos",
    title: "PCOS / PCOD Management",
    shortDescription:
      "Home-food meal plans, steady eating times and daily follow-ups to support PCOS / PCOD.",
    image: pcodPcosImg,
    imageAlt:
      "Ragi dosa, leafy green poriyal, pomegranate, pumpkin seeds and flaxseeds arranged on ceramic plates for PCOS/PCOD nutrition",
    icon: "🌸",
    tone: "sun-soft",
    eyebrow: "Hormonal nutrition · PCOS & PCOD Care",
    heroTitle:
      "A practical PCOS / PCOD eating plan that keeps your home food.",
    heroLead:
      "A Tamil-friendly diet chart built around your cycle pattern, cravings and daily routine, with regular meal times and daily follow-ups to keep you consistent.",
    whoItIsFor: "Irregular cycles, acne, hair fall, belly weight, cravings & fatigue",
    seoTitle: "PCOS & PCOD Dietitian Online | Tamil & Indian Diet Plan",
    seoDescription:
      "Support PCOS/PCOD with Tamil & Indian home meals, regular eating times and daily follow-ups from Dietitian Sarath (MSc Clinical Nutrition).",
    keywords: [
      "PCOS dietitian online",
      "PCOD Indian diet chart",
      "Tamil PCOS nutritionist",
      "PCOS diet plan for weight loss",
      "PCOS meal timing",
    ],
    symptoms: [
      {
        icon: "✨",
        title: "Acne & Hair Thinning",
        description:
          "Breakouts along the jawline and hair fall are common with PCOS and often worsen with irregular, carb-heavy meals.",
      },
      {
        icon: "📅",
        title: "Irregular Periods",
        description:
          "Late, missed or unpredictable cycles are often linked to stress, under-eating and uneven daily routines.",
      },
      {
        icon: "⚖️",
        title: "Midsection Weight Gain",
        description:
          "Weight gathers around the belly, and energy crashes after heavy rice or sweet-based meals.",
      },
      {
        icon: "🍬",
        title: "Sugar Cravings",
        description:
          "Long gaps between meals and low-protein breakfasts trigger strong cravings through the afternoon.",
      },
    ],
    timeline: "Energy and cravings often settle in 2–4 weeks; cycles take a few months of steady habits",
    checkIns: "Daily WhatsApp follow-ups",
    kitchenFocus: "Millets, dal, fermented batters & protein-first Tamil plates",
    overview: [
      "PCOS and PCOD are rarely helped by skipping rice or starving through dinner. When meals leave you hungry, cravings get stronger and the next meal gets bigger.",
      "We arrange protein, vegetables and measured carbohydrates around the meals you already cook, and set regular eating times, so energy stays steady through the day.",
    ],
    pillars: [
      {
        title: "Protein-first plates",
        description:
          "Eat dal, egg, paneer or fish and vegetables first, then your rice or roti, so you feel full and avoid post-meal crashes.",
      },
      {
        title: "Regular eating times",
        description:
          "A set breakfast, lunch, snack and early dinner so long gaps and late-night eating stop driving cravings.",
      },
      {
        title: "Cycle-aware daily follow-up",
        description:
          "We adjust portions and snacks around your energy, PMS days and busy weeks, based on what you tell us each day.",
      },
      {
        title: "Gentle fat loss if needed",
        description:
          "A comfortable plan without crash dieting, so you keep your strength, hair and mood.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast · 8:00 am",
        title: "Protein breakfast",
        details:
          "2 ragi or moong dal dosas with sambar and 1 boiled egg or paneer bhurji.",
      },
      {
        time: "Mid-morning · 11:00 am",
        title: "Fruit and nuts",
        details: "Guava or papaya with a few soaked almonds and pumpkin seeds.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Balanced home plate",
        details:
          "Hand-pounded rice or phulkas, poriyal or kootu, thick dal or fish curry and curd.",
      },
      {
        time: "Dinner · by 8:00 pm",
        title: "Light, early and satisfying",
        details:
          "Vegetable adai or millet khichdi with roasted chana chutney and sautéed greens.",
      },
    ],
    included: [
      "Personalised weekly diet chart built around your family kitchen",
      "Fixed eating times that fit your workday and cycle",
      "Craving and eating-out swaps so social meals stay stress-free",
      "Daily WhatsApp follow-ups with quick feedback",
      "Review of your recent blood reports to guide food choices",
    ],
    faqs: [
      {
        question: "Do I have to quit rice or dairy completely?",
        answer:
          "Usually no. We adjust portions, meal order and combinations first, so the plan feels easy to follow for the long term.",
      },
      {
        question: "How long before I see a change?",
        answer:
          "Many women notice better energy, less bloating and fewer cravings within a few weeks. Cycles respond more slowly and need a few months of steady habits.",
      },
    ],
  },
  {
    slug: "thyroid",
    title: "Thyroid Health",
    shortDescription:
      "Warm, balanced home meals at regular times to support energy, digestion and steady weight.",
    image: thyroidImg,
    imageAlt:
      "Warm ginger-tulsi herbal tea with steamed idlis, yellow moong dal sambar, walnuts and Brazil nuts for thyroid-friendly nutrition",
    icon: "🍵",
    tone: "sky",
    eyebrow: "Metabolic care · Hypothyroid & Hashimoto’s",
    heroTitle:
      "Steadier energy, lighter digestion and realistic weight control.",
    heroLead:
      "A thyroid-friendly Tamil & Indian diet chart with regular meal times and daily follow-ups, so fatigue and stubborn weight don’t run your week.",
    whoItIsFor: "Hypothyroidism, borderline thyroid, Hashimoto’s, fatigue & weight gain",
    seoTitle: "Thyroid Dietitian Online | Tamil & Indian Thyroid Diet Plan",
    seoDescription:
      "Support energy, digestion and steady weight with a thyroid-friendly Tamil & Indian meal plan, regular eating times and daily WhatsApp follow-ups.",
    keywords: [
      "thyroid dietitian online",
      "hypothyroidism Indian diet plan",
      "Hashimoto nutritionist India",
      "Tamil thyroid diet chart",
      "thyroid weight loss diet",
    ],
    symptoms: [
      {
        icon: "🔋",
        title: "Morning Fatigue & Fog",
        description:
          "Waking up tired and sluggish, with an energy dip after lunch.",
      },
      {
        icon: "⚖️",
        title: "Slow, Steady Weight Gain",
        description:
          "Weight creeps up and puffiness stays, even when you eat less than before.",
      },
      {
        icon: "💇‍♀️",
        title: "Hair Fall & Dry Skin",
        description:
          "Low protein intake and skipped meals can leave hair thin and skin dry.",
      },
      {
        icon: "🌿",
        title: "Bloating & Constipation",
        description:
          "Slow digestion leaves you feeling heavy, gassy and irregular.",
      },
    ],
    timeline: "Better energy and digestion often in 4–8 weeks; steady weight change over 8–12 weeks",
    checkIns: "Daily WhatsApp follow-ups",
    kitchenFocus: "Warm cooked meals, protein at every meal & gut-friendly fibre",
    overview: [
      "Living with a slow thyroid often means feeling tired even when you eat very little. Cutting food further usually makes the tiredness and hair fall worse.",
      "We build protein-rich, easy-to-digest meals from everyday Tamil & Indian food, set a steady daily eating schedule, and use daily follow-ups to adjust the plan to how you actually feel.",
    ],
    pillars: [
      {
        title: "Regular, unhurried meal times",
        description:
          "A fixed breakfast, lunch, snack and dinner schedule, with a calm gap between tea or coffee and meals so you eat properly.",
      },
      {
        title: "Protein at every meal",
        description:
          "Realistic vegetarian and non-vegetarian protein choices spread across the day to keep energy up.",
      },
      {
        title: "Warm, cooked vegetables",
        description:
          "Well-cooked sabzis, greens and kootu in normal portions, instead of raw excess or extreme restriction.",
      },
      {
        title: "Gut-friendly eating",
        description:
          "Curd, buttermilk, fermented batters and fibre-rich vegetables to ease bloating and constipation.",
      },
    ],
    sampleDay: [
      {
        time: "Early morning · 7:00 am",
        title: "Gentle start",
        details:
          "Warm water on waking, then a calm gap before tea or coffee and breakfast.",
      },
      {
        time: "Breakfast · 8:30 am",
        title: "Warm, protein-led breakfast",
        details:
          "Idli with sambar and a side of boiled egg or roasted gram podi, plus a few soaked walnuts.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Steady afternoon energy",
        details:
          "2 chapatis or a moderate portion of rice with keerai, dal, curd and cooked vegetables.",
      },
      {
        time: "Dinner · by 8:00 pm",
        title: "Easy-to-digest dinner",
        details:
          "Vegetable soup with grilled paneer or chicken, or moong dal cheela with mint chutney.",
      },
    ],
    included: [
      "Personalised diet chart with meal portions and eating times",
      "Review of your recent blood reports to guide food choices",
      "Simple routines for low-energy days",
      "Daily WhatsApp follow-ups with adjustments as you progress",
    ],
    faqs: [
      {
        question: "Do I have to avoid cabbage, cauliflower and broccoli forever?",
        answer:
          "No. Normal portions of well-cooked vegetables like these are fine for most people. We keep your sabzis and focus on cooking them well.",
      },
      {
        question: "Does this plan change anything about my doctor’s care?",
        answer:
          "No. We only guide food choices, eating times and daily habits. Please continue to follow your own doctor’s advice.",
      },
    ],
  },
  {
    slug: "fertility-conception",
    title: "Fertility & Conception Support",
    shortDescription:
      "Nourishing home meals and steady routines while you prepare to conceive.",
    image: fertilityImg,
    imageAlt:
      "Saffron-almond milk, pomegranate, avocado with pumpkin seeds, spinach poriyal and sprouted moong salad for fertility nutrition",
    icon: "🌱",
    tone: "lilac",
    eyebrow: "Preconception nutrition · Natural & Assisted Cycles",
    heroTitle:
      "Build a strong eating routine while you prepare for pregnancy.",
    heroLead:
      "Warm, balanced Tamil & Indian meals at regular times, with daily follow-ups to keep you consistent through every cycle.",
    whoItIsFor: "Preparing to conceive, PCOS and fertility, IUI / IVF diet support",
    seoTitle: "Fertility Nutritionist Online | Preconception Diet Plan",
    seoDescription:
      "Prepare for pregnancy with a balanced Tamil & Indian preconception meal plan, regular eating times and daily follow-ups from Dietitian Sarath.",
    keywords: [
      "fertility nutritionist online",
      "preconception diet plan India",
      "IVF IUI diet support",
      "PCOS fertility dietitian",
      "diet to prepare for pregnancy",
    ],
    symptoms: [
      {
        icon: "🌱",
        title: "Preparing for Pregnancy",
        description:
          "Many couples want to improve their eating habits for a few months before trying to conceive.",
      },
      {
        icon: "🥚",
        title: "Irregular or Unpredictable Cycles",
        description:
          "Skipped meals, stress and crash dieting can make cycles harder to predict.",
      },
      {
        icon: "🥗",
        title: "Unbalanced Daily Diet",
        description:
          "Too little protein, greens and fruit, and too many refined snacks, leave your meals short on variety.",
      },
      {
        icon: "🩺",
        title: "IUI & IVF Diet Support",
        description:
          "Gentle, protein-rich meal plans that fit alongside your clinic’s schedule and your doctor’s guidance.",
      },
    ],
    timeline: "Ideally 3 months of steady habits before trying to conceive",
    checkIns: "Daily WhatsApp follow-ups",
    kitchenFocus: "Greens, pulses, nuts, fruit & warm home-cooked foods",
    overview: [
      "Preparing for pregnancy starts with everyday eating. Regular meals, enough protein and a variety of vegetables and fruit make a solid base.",
      "We build this from familiar Tamil & Indian food, set realistic eating times, and keep you on track with daily follow-ups, without extreme diets or complicated ingredient lists.",
    ],
    pillars: [
      {
        title: "Balanced, regular meals",
        description:
          "Steady meal times with protein, vegetables and measured carbohydrates, so blood sugar and energy stay even.",
      },
      {
        title: "Colourful, varied plate",
        description:
          "Greens, pomegranate, nuts, seeds and seasonal fruit worked into everyday meals.",
      },
      {
        title: "Gentle weight balance",
        description:
          "If weight loss or gain is needed, we do it slowly and comfortably, without extreme dieting.",
      },
      {
        title: "Family-friendly cooking",
        description:
          "Simple recipes your whole household can eat, so partners can eat well together.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast · 8:00 am",
        title: "Warm, protein-rich start",
        details:
          "A vegetable omelette or ragi-moong dosa with soaked almonds and walnuts.",
      },
      {
        time: "Mid-morning · 11:00 am",
        title: "Fruit and sprouts",
        details:
          "Fresh pomegranate or orange with a small bowl of sprouted green gram sundal.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Balanced home thali",
        details:
          "Hand-pounded rice, murungai keerai or spinach poriyal, thick dal or fish curry and curd.",
      },
      {
        time: "Dinner · by 8:00 pm",
        title: "Calm, light evening meal",
        details:
          "2 chapatis with paneer or chana curry and sautéed vegetables.",
      },
    ],
    included: [
      "Personalised diet chart with portions and eating times",
      "Review of your recent blood reports to guide food choices",
      "Meal ideas for partners who want to eat well together",
      "Daily WhatsApp follow-ups through every cycle",
    ],
    faqs: [
      {
        question: "When should I start before trying to conceive?",
        answer:
          "Starting around 3 months ahead gives your new habits time to settle in, though healthy eating helps at any stage.",
      },
      {
        question: "Can I follow this alongside IUI or IVF?",
        answer:
          "Yes. We only guide food and eating times, so your plan fits around your clinic’s schedule and your doctor’s advice.",
      },
    ],
  },
  {
    slug: "periods-hormone-balance",
    title: "Periods & Hormone Balance",
    shortDescription:
      "Cycle-friendly meals and steady eating times to ease PMS, cramps and low energy.",
    image: periodsImg,
    imageAlt:
      "Sesame-jaggery laddoos, flaxseeds, sunflower seeds, beetroot poriyal, ragi kanji and ginger tea for periods and hormone balance",
    icon: "🌺",
    tone: "mint",
    eyebrow: "Cycle health · PMS, Cramps & Irregularity",
    heroTitle:
      "Calmer periods, less bloating and steadier moods through your month.",
    heroLead:
      "A cycle-friendly Tamil & Indian meal plan with regular eating times and daily follow-ups, so you eat well on easy days and hard days.",
    whoItIsFor: "PMS, painful periods, heavy or scanty flow, late cycles & fatigue",
    seoTitle: "Periods & Hormone Balance Dietitian | PMS & Cycle Diet Plan",
    seoDescription:
      "Ease PMS, period discomfort and irregular cycles with cycle-friendly Tamil & Indian meals and daily follow-ups by Dietitian Sarath.",
    keywords: [
      "hormone balance dietitian online",
      "PMS and period diet plan",
      "irregular periods Indian diet",
      "cycle syncing food India",
      "women hormone nutritionist",
    ],
    symptoms: [
      {
        icon: "😣",
        title: "Cramps & Bloating",
        description:
          "Heavy, oily or very sweet meals and long gaps without food can make period week feel worse.",
      },
      {
        icon: "🌙",
        title: "PMS & Mood Swings",
        description:
          "Energy dips and strong cravings before your period often come with irritability and headaches.",
      },
      {
        icon: "📅",
        title: "Unpredictable Cycles",
        description:
          "Late cycles and heavy or scanty flow are often linked to stress and irregular eating.",
      },
      {
        icon: "⚡",
        title: "Cycle-Week Fatigue",
        description:
          "Low energy and afternoon slumps around your period call for steadier meals and snacks.",
      },
    ],
    timeline: "Most women notice a difference over 2–3 cycles of steady habits",
    checkIns: "Daily WhatsApp follow-ups matched to your cycle",
    kitchenFocus: "Warm ragi and millet meals, greens, seeds, sesame & ginger tea",
    overview: [
      "Painful cramps, pre-period cravings and mid-month energy crashes are signals from your body. You don’t have to simply put up with them.",
      "We keep meal times regular, add warming and iron-rich foods in the right weeks, and plan simple snacks for cravings. Daily follow-ups let us adjust as your cycle moves through the month.",
    ],
    pillars: [
      {
        title: "PMS & craving snacks",
        description:
          "Planned evening snacks with complex carbohydrates and nuts, to ease sugar cravings before your period.",
      },
      {
        title: "Warm, gentle food in period week",
        description:
          "Light, warm meals like ragi kanji, soups and ginger tea when your body wants comfort.",
      },
      {
        title: "Iron-rich everyday foods",
        description:
          "Greens, beetroot, dates, sesame and pulses paired with a citrus fruit to keep stamina up after your period.",
      },
      {
        title: "Digestion & fibre",
        description:
          "Daily vegetables, fruit, curd and buttermilk to prevent cycle-related constipation and bloating.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast · 8:00 am",
        title: "Gentle, warming start",
        details:
          "Ragi kanji or vegetable pongal with 1 boiled egg or sprouts, and warm ginger-jeera tea.",
      },
      {
        time: "Mid-morning · 11:00 am",
        title: "Seed and jaggery snack",
        details:
          "1 sesame-jaggery laddoo with a spoon of pumpkin and sunflower seeds.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Iron and fibre plate",
        details:
          "Rice or millet with beetroot or greens poriyal, sambar, lemon rasam and curd.",
      },
      {
        time: "Dinner · by 8:00 pm",
        title: "Light, bloat-friendly dinner",
        details:
          "2 soft moong dal dosas with coconut-coriander chutney and sautéed vegetables.",
      },
    ],
    included: [
      "Personalised diet chart with eating times that fit your cycle",
      "Simple snack swaps for PMS cravings and low-energy days",
      "Review of your recent blood reports to guide food choices",
      "Daily WhatsApp support during tough PMS or period days",
    ],
    faqs: [
      {
        question: "Do I need to follow a different diet every week of my cycle?",
        answer:
          "No. We keep it simple: a steady base plan all month, with small changes to snacks and meals in the days you need them most.",
      },
      {
        question: "Will this help if my periods come only once in 45–60 days?",
        answer:
          "Regular meals, enough food and lower stress all support healthier cycles. We look at your eating pattern and daily routine and build a plan around it, though results vary between people.",
      },
    ],
  },
  {
    slug: "menopause-care",
    title: "Menopause / Perimenopause Care",
    shortDescription:
      "Calcium-rich, protein-forward home meals and steady eating times for midlife wellbeing.",
    image: menopauseImg,
    imageAlt:
      "Ragi idiyappam, sautéed moringa drumstick leaves, sesame chutney, homemade curd, soaked figs and walnuts for menopause nutrition",
    icon: "🍃",
    tone: "rose",
    eyebrow: "Midlife care · Perimenopause & Menopause",
    heroTitle:
      "Eat for strong bones, better sleep and a steadier waistline in midlife.",
    heroLead:
      "A thoughtful Tamil & Indian meal plan for women in their 40s and 50s, with regular eating times and daily follow-ups to keep energy and sleep on track.",
    whoItIsFor: "Hot flashes, belly fat, joint stiffness, brain fog & poor sleep",
    seoTitle: "Menopause & Perimenopause Dietitian | Midlife Diet Plan",
    seoDescription:
      "Eat well through perimenopause and menopause with Tamil & Indian meals for energy, sleep, bone strength and belly weight, with daily follow-ups.",
    keywords: [
      "menopause dietitian online",
      "perimenopause Indian diet plan",
      "menopause belly fat diet",
      "hot flashes diet India",
      "bone health food for women",
    ],
    symptoms: [
      {
        icon: "🔥",
        title: "Hot Flashes & Night Sweats",
        description:
          "Light, early dinners and fewer late-evening triggers can make nights more comfortable.",
      },
      {
        icon: "⚖️",
        title: "Midsection Weight Shift",
        description:
          "Weight settles around the waist in midlife, so protein and portion balance matter more than ever.",
      },
      {
        icon: "🦴",
        title: "Joint Stiffness & Bone Health",
        description:
          "Calcium-rich foods such as ragi, sesame, curd and greens support bones as you age.",
      },
      {
        icon: "🧠",
        title: "Brain Fog & Tiredness",
        description:
          "Regular meals, good hydration and balanced plates help lift afternoon energy dips.",
      },
    ],
    timeline: "Better sleep and energy often in 4–8 weeks; waistline change over 8–12 weeks",
    checkIns: "Daily WhatsApp follow-ups",
    kitchenFocus: "Ragi, sesame, curd, greens, moringa, pulses & light early dinners",
    overview: [
      "In perimenopause and menopause, the same diet that worked at 28 often stops working at 45. Weight shifts to the waist, sleep gets lighter and energy dips.",
      "We raise protein from everyday food, build calcium-rich Tamil staples like ragi, sesame, curd and drumstick leaves into your meals, and move dinner earlier and lighter so sleep can improve.",
    ],
    pillars: [
      {
        title: "Bone-friendly foods",
        description:
          "Daily ragi, sesame, curd, greens and pulses, so your plate supports bones and joints.",
      },
      {
        title: "Evening habits for better nights",
        description:
          "An early, lighter dinner and a calmer evening routine to make night sweats and waking easier to manage.",
      },
      {
        title: "Protein for midlife strength",
        description:
          "Protein spread over the day to protect muscle and keep waist weight under control.",
      },
      {
        title: "Heart-friendly everyday food",
        description:
          "More fibre, less fried food and a balanced oil intake in your regular home cooking.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast · 8:00 am",
        title: "Calcium and protein breakfast",
        details:
          "Ragi idiyappam or ragi dosa with sesame chutney and egg whites or moong dal.",
      },
      {
        time: "Mid-morning · 11:00 am",
        title: "Nuts and fruit",
        details: "Soaked walnuts and figs with a small bowl of papaya or guava.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Moringa and millet thali",
        details:
          "A moderate portion of rice or 2 rotis, drumstick-leaf poriyal, dal or fish curry and homemade curd.",
      },
      {
        time: "Dinner · by 7:30 pm",
        title: "Cool, sleep-friendly dinner",
        details:
          "Vegetable millet khichdi or phulkas with palak paneer, finished at least 2 hours before bed.",
      },
    ],
    included: [
      "Personalised diet chart with portions and eating times",
      "Protein and calcium food checklist for vegetarian and non-vegetarian kitchens",
      "Review of your recent blood reports to guide food choices",
      "Daily WhatsApp follow-ups and adjustments",
    ],
    faqs: [
      {
        question: "Why am I gaining belly weight even though I eat less now?",
        answer:
          "Midlife changes can slow your body’s calorie use and shift where weight settles. Raising protein, balancing meal times and keeping portions steady helps, without starving.",
      },
      {
        question: "Can I eat tofu, soya chunks or flaxseeds?",
        answer:
          "In moderate whole-food portions, these are fine for most women and can be part of your meals. If your doctor has given you specific advice, please follow it.",
      },
    ],
  },
  {
    slug: "postpartum-recovery",
    title: "Postpartum Recovery",
    shortDescription:
      "Warm, nourishing home meals to rebuild strength and support breastfeeding after childbirth.",
    image: postpartumImg,
    imageAlt:
      "Traditional South Indian postpartum recovery spread with garlic pepper rasam, steamed rice, moong dal, ghee and almond-jaggery balls",
    icon: "🤱",
    tone: "sun-soft",
    eyebrow: "New-mother care · Recovery & Lactation Nutrition",
    heroTitle:
      "Recover well, feed your baby and regain strength without crash dieting.",
    heroLead:
      "Warm, traditional South Indian recovery food with practical meal timing for new mothers, with flexible daily follow-ups that fit around your baby’s schedule.",
    whoItIsFor: "New mothers (0–24 months postpartum), breastfeeding, fatigue & gentle weight loss",
    seoTitle: "Postpartum & Breastfeeding Dietitian | Recovery Diet Plan",
    seoDescription:
      "Nourish postpartum recovery and breastfeeding with practical Tamil & Indian home meals, flexible eating times and gentle weight loss guidance.",
    keywords: [
      "postpartum dietitian online",
      "breastfeeding diet plan India",
      "post delivery weight loss Indian diet",
      "Tamil postpartum food plan",
      "new mom recovery food",
    ],
    symptoms: [
      {
        icon: "🤱",
        title: "Post-Delivery Exhaustion",
        description:
          "Broken sleep and constant feeding leave little time to eat well, so energy stays low.",
      },
      {
        icon: "🥛",
        title: "Breastfeeding Nourishment",
        description:
          "Warm, traditional foods and regular water intake keep you comfortable while feeding.",
      },
      {
        icon: "⚖️",
        title: "Gentle, Gradual Weight Loss",
        description:
          "Slow, comfortable weight loss paced to protect your energy, hair and recovery.",
      },
      {
        icon: "⏱️",
        title: "Zero-Stress Mom Meals",
        description:
          "Quick 10-minute meals and one-hand snacks designed for mothers caring for a newborn.",
      },
    ],
    timeline: "Better stamina often in 4–8 weeks; weight comes down gently over several months",
    checkIns: "Flexible daily WhatsApp follow-ups",
    kitchenFocus: "Easy-to-digest protein, warm rasam, dal, greens, nuts & curd",
    overview: [
      "Between broken sleep and feeding schedules, new mothers are often pushed toward either heavy sweets all day or sudden crash dieting to lose baby weight.",
      "Neither serves you well. We keep the comforting traditional foods while making sure you get enough protein, fluids and regular meals, and we start gentle weight loss only when your body is ready.",
    ],
    pillars: [
      {
        title: "Healing and stamina",
        description:
          "Easy-to-digest protein, greens and warm meals to rebuild strength after delivery.",
      },
      {
        title: "Breastfeeding-friendly meals",
        description:
          "Traditional foods like garlic, pepper, oats, moringa and milk or curd, with simple hydration reminders.",
      },
      {
        title: "Gradual weight recovery",
        description:
          "No crash diets. Portions and timing are balanced gently for your postpartum stage.",
      },
      {
        title: "Easy meals for tired days",
        description:
          "One-hand snacks and simple one-pot meals that work even on 4-hour sleep nights.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast · 8:00 am",
        title: "Warm, comforting start",
        details:
          "Oats or ragi porridge with soaked almonds, plus 2 soft idlis with sambar or a boiled egg.",
      },
      {
        time: "Mid-morning · 11:00 am",
        title: "One-hand snack",
        details:
          "A dry-ginger almond-jaggery ball with a glass of warm milk or jeera water.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Restorative South Indian meal",
        details:
          "Soft rice with moong dal and a little ghee, garlic-pepper rasam, keerai and paneer or fish.",
      },
      {
        time: "Dinner · by 8:00 pm",
        title: "Gentle evening meal",
        details:
          "Vegetable khichdi or 2 phulkas with light dal or chicken stew, and warm milk later if hungry.",
      },
    ],
    included: [
      "Stage-specific plan for vaginal or C-section recovery",
      "Review of your recent blood reports to guide food choices",
      "Breastfeeding-friendly hydration and snack planner",
      "Flexible WhatsApp follow-ups that fit around your baby’s schedule",
    ],
    faqs: [
      {
        question: "Can I lose pregnancy weight while breastfeeding?",
        answer:
          "Yes, gently and gradually, once your feeding routine is settled. We avoid steep cuts so your energy stays up.",
      },
      {
        question: "What if I delivered over a year ago and still feel drained?",
        answer:
          "Many mothers still feel tired long after delivery. We look at your daily eating pattern and rebuild your routine step by step.",
      },
    ],
  },
  {
    slug: "womens-wellness",
    title: "Overall Women’s Wellness",
    shortDescription:
      "Practical everyday eating for energy, digestion, hair and long-term wellbeing.",
    image: wellnessImg,
    imageAlt:
      "Tamil-friendly women's wellness meal spread with vegetable millet pongal, spiced buttermilk, fresh guava, papaya, sundal and greens poriyal",
    icon: "🌿",
    tone: "sky",
    eyebrow: "Preventive care · Everyday Women’s Health",
    heroTitle:
      "Feel energetic through workdays, sleep deeper and keep digestion calm.",
    heroLead:
      "For women who want a simple, Tamil-friendly eating rhythm for energy, digestion, hair and skin, with daily follow-ups to keep habits easy.",
    whoItIsFor: "Fatigue, bloating, hair fall, busy professionals & preventive care",
    seoTitle: "Women’s Wellness Dietitian Online | Energy, Gut & Hair Diet Plan",
    seoDescription:
      "Fix daily fatigue, bloating and hair fall with practical Indian & Tamil home-food plans, regular eating times and daily follow-ups by Dietitian Sarath.",
    keywords: [
      "women wellness dietitian online",
      "diet for hair fall and fatigue",
      "gut health Indian diet plan",
      "working women diet chart India",
      "healthy eating plan for women",
    ],
    symptoms: [
      {
        icon: "🔋",
        title: "Constant Tiredness",
        description:
          "Waking up drained and slumping after lunch often follows skipped breakfasts and low-protein meals.",
      },
      {
        icon: "🌿",
        title: "Bloating & Acidity",
        description:
          "Long gaps between meals and heavy late dinners lead to evening gas and discomfort.",
      },
      {
        icon: "💇‍♀️",
        title: "Hair Fall & Dull Skin",
        description:
          "Too little protein and irregular meals can show up in your hair and skin.",
      },
      {
        icon: "💼",
        title: "Busy Workday Eating",
        description:
          "Simple tiffin, snack and meal-timing routines that fit into a packed schedule.",
      },
    ],
    timeline: "4–8 weeks to settle into easy daily habits",
    checkIns: "Daily WhatsApp follow-ups",
    kitchenFocus: "Balanced home tiffins, chaas, millets, greens & hydration",
    overview: [
      "Good nutrition isn’t only for managing a diagnosis. Many women reach out because they feel sleepy after lunch, struggle with acidity and bloating, notice hair thinning or skip meals during busy workdays.",
      "We simplify your week with realistic breakfast ideas, gut-friendly fermented staples, balanced family plates and fixed meal times that keep you feeling strong all year.",
    ],
    pillars: [
      {
        title: "Gut & digestion",
        description:
          "Fibre, fermented batters, buttermilk and calm meal timings to ease acidity and bloating.",
      },
      {
        title: "All-day energy",
        description:
          "Balanced breakfast, lunch and an afternoon snack to prevent mid-afternoon slumps.",
      },
      {
        title: "Hair & skin from the plate",
        description:
          "Protein, greens, nuts and fruit built into everyday meals, even on rushed days.",
      },
      {
        title: "Simple Tamil-friendly templates",
        description:
          "15-minute weekday breakfasts and desk-ready lunch boxes without exotic ingredients.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast · 8:00 am",
        title: "Quick 10-minute start",
        details:
          "Vegetable millet pongal or oats upma with a boiled egg or sprouts and chutney.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Desk-friendly tiffin",
        details:
          "Lemon or curd rice with rajma or chana sundal and a crunchy veggie box.",
      },
      {
        time: "Evening · 5:00 pm",
        title: "Light refresher",
        details:
          "Spiced buttermilk with curry leaves, mixed seeds and guava or papaya.",
      },
      {
        time: "Dinner · by 8:00 pm",
        title: "Early, sleep-friendly dinner",
        details:
          "2 soft dosas or chapatis with vegetable kurma or dal, at least 2 hours before bed.",
      },
    ],
    included: [
      "Review of your weekday and weekend eating routine",
      "Simple 15-minute Tamil & Indian meal and tiffin ideas",
      "Review of your recent blood reports to guide food choices",
      "Daily WhatsApp follow-ups to keep habits effortless",
    ],
    faqs: [
      {
        question: "Is this suitable if I have no diagnosed condition?",
        answer:
          "Yes. It’s built for women who want better digestion, steady energy and healthy everyday habits.",
      },
      {
        question: "Will the plan work if I cook for my whole family?",
        answer:
          "Yes. Every suggestion uses regular Indian kitchen ingredients, so you never feel left out at the dining table.",
      },
    ],
  },
  {
    slug: "fatty-liver",
    title: "Fatty Liver & Metabolic Care",
    shortDescription:
      "Light, balanced Tamil & Indian meals at fixed times to support liver health and waist weight.",
    image: weightLossImg,
    imageAlt:
      "Wholesome Indian home-cooked meal bowl with fibre-rich vegetables, sprouts and protein for a fatty liver friendly diet",
    icon: "🌿",
    tone: "mint",
    eyebrow: "Liver & Metabolic Health · Clinical Nutrition",
    heroTitle:
      "Eat lighter, eat on time and support your liver without extreme fasting.",
    heroLead:
      "A Tamil & Indian home-food plan that cuts refined carbs and oily foods, adds fibre and protein, and sets early dinner times, with daily follow-ups to keep you steady.",
    whoItIsFor:
      "Grade 1 & Grade 2 fatty liver, high triglycerides & belly weight",
    timeline: "Steady habits in 8–12 weeks; review progress with your doctor",
    checkIns: "Daily WhatsApp follow-ups",
    kitchenFocus:
      "Smaller rice portions, more vegetables, protein at every meal & early dinners",
    seoTitle:
      "Fatty Liver Dietitian Online | Tamil & Indian Fatty Liver Diet Plan",
    seoDescription:
      "Support liver health with Dietitian Sarath (MSc Clinical Nutrition). Practical Tamil & Indian fatty liver diet plan with eating times and daily WhatsApp follow-ups.",
    keywords: [
      "fatty liver dietitian online",
      "Tamil fatty liver diet plan",
      "fatty liver Indian diet chart",
      "liver friendly diet India",
      "belly fat diet plan",
    ],
    symptoms: [
      {
        icon: "🩺",
        title: "Grade 1 or 2 Fatty Liver",
        description:
          "A scan finding that is often linked to extra belly weight, refined carbs and irregular eating.",
      },
      {
        icon: "📈",
        title: "High Triglycerides",
        description:
          "Large rice portions, bakery snacks, sweet drinks and late dinners can all push levels up, even on a vegetarian diet.",
      },
      {
        icon: "😮‍💨",
        title: "Post-Meal Heaviness",
        description:
          "Feeling heavy and sleepy after big meals, especially oily or rice-heavy lunches.",
      },
      {
        icon: "⚖️",
        title: "Central Belly Weight",
        description:
          "Stubborn midsection fat linked to desk work, stress and irregular meal timings.",
      },
    ],
    overview: [
      "Fatty liver is not caused only by fat in food. It is often driven by large portions of refined carbohydrates, sweet drinks, oily snacks and irregular meal times.",
      "We build lighter Tamil & Indian meals with measured rice or millets, enough protein, plenty of vegetables and greens, and an early dinner. Daily follow-ups help you stay consistent while your habits settle.",
    ],
    pillars: [
      {
        title: "Smaller refined-carb portions",
        description:
          "Practical swaps for large rice portions, bakery snacks, fruit juices and sweetened tea or coffee, without feeling deprived.",
      },
      {
        title: "Protein and fibre together",
        description:
          "Dal, paneer, curd, eggs or fish with plenty of poriyal and keerai at every main meal.",
      },
      {
        title: "Less oil, same flavour",
        description:
          "Cooking tips and portion guidance so your food stays tasty with less fried and oily food.",
      },
      {
        title: "Early dinner routine",
        description:
          "A lighter dinner finished early in the evening, with a short walk afterwards.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast · 8:00 am",
        title: "Light, high-fibre start",
        details:
          "2 ragi or moong-dal adai with pudina chutney and 1 boiled egg or sprouted green gram.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Liver-friendly Tamil plate",
        details:
          "A measured portion of parboiled rice with keerai kootu, cluster beans poriyal and grilled fish or paneer.",
      },
      {
        time: "Evening · 5:00 pm",
        title: "Refreshing snack",
        details:
          "Unsweetened tea or spiced buttermilk with a handful of soaked walnuts and a guava.",
      },
      {
        time: "Dinner · by 7:30 pm",
        title: "Early, light dinner",
        details:
          "2 phulkas or vegetable soup with bottle-gourd sambar and sautéed tofu or mushrooms.",
      },
    ],
    included: [
      "Review of your scan findings and recent blood reports to guide food choices",
      "Weekly Tamil & Indian meal plan with oil and portion guidance",
      "Eating-out, festival and travel swaps to protect your progress",
      "Daily WhatsApp follow-ups to keep meal times and cravings on track",
    ],
    faqs: [
      {
        question: "Can diet help with Grade 1 or Grade 2 fatty liver?",
        answer:
          "Yes. For many people, healthy weight loss, fewer refined carbs and sugary drinks, and regular protein and fibre make a real difference. Your doctor can review your progress with follow-up scans.",
      },
      {
        question: "Do I have to stop eating rice completely?",
        answer:
          "No. We right-size your rice portions, pair them with plenty of vegetables and protein, and mix in millets or chapati where it suits you.",
      },
    ],
  },
  {
    slug: "diabetes-care",
    title: "Diabetes & Blood Sugar Care",
    shortDescription:
      "Smart Tamil & Indian food pairings and steady eating times for steadier daily energy.",
    image: thyroidImg,
    imageAlt:
      "Balanced South Indian blood-sugar-friendly meal plate with fibre-rich vegetables, protein and whole-grain staples",
    icon: "🩸",
    tone: "sky",
    eyebrow: "Blood Sugar Balance · Type 2 & Prediabetes",
    heroTitle:
      "Eat in a way that keeps your energy steady without giving up home food.",
    heroLead:
      "A practical nutrition plan for Type 2 diabetes, prediabetes and high blood sugar, built on smart food pairing, fixed meal times and daily follow-ups.",
    whoItIsFor:
      "Type 2 diabetes, prediabetes, borderline sugar levels & post-meal energy crashes",
    timeline: "Steadier daily energy often in 2–4 weeks; review your lab results with your doctor",
    checkIns: "Daily WhatsApp follow-ups",
    kitchenFocus:
      "Fibre and protein first, measured carbs, balanced snacks & regular meal times",
    seoTitle:
      "Diabetes Dietitian Online | Tamil & Indian Diet Plan for Blood Sugar",
    seoDescription:
      "Eat well with Type 2 diabetes or prediabetes. Practical Tamil & Indian home-food plans with meal timings and daily follow-ups by Dietitian Sarath.",
    keywords: [
      "diabetes dietitian online",
      "Tamil diabetic diet plan",
      "Indian diet chart for blood sugar",
      "prediabetes nutritionist India",
      "diabetic meal timing",
    ],
    symptoms: [
      {
        icon: "📊",
        title: "High Fasting or HbA1c",
        description:
          "Elevated morning readings or a rising HbA1c, even after cutting out sweets.",
      },
      {
        icon: "😴",
        title: "Post-Lunch Crashes",
        description:
          "Heavy sleepiness after rice-based lunches, followed by strong hunger and irritability at 4 pm.",
      },
      {
        icon: "🌙",
        title: "Late-Night Cravings",
        description:
          "Unbalanced dinners or skipped evening snacks lead to late-night hunger and sugar cravings.",
      },
      {
        icon: "⏰",
        title: "Irregular Meal Times",
        description:
          "Big gaps between meals and late dinners make daily readings harder to keep steady.",
      },
    ],
    overview: [
      "Eating well with diabetes doesn’t mean bland, boiled food or fearing every grain of rice or fruit.",
      "By eating vegetables and protein before your carbs, pairing idli or dosa with sambar and egg or paneer, and spacing meals and snacks evenly, you can avoid big swings in energy and keep eating the food you love.",
    ],
    pillars: [
      {
        title: "Fibre and protein first",
        description:
          "Start meals with salad or poriyal and protein, then eat your carbs, so energy rises gradually.",
      },
      {
        title: "Everyday South Indian staples",
        description:
          "Millets, hand-pounded rice, pesarattu, sundal and dal-rich batters in realistic family portions.",
      },
      {
        title: "Fixed meal times",
        description:
          "Evenly spaced breakfast, lunch, snack and early dinner, so you avoid long gaps and late-night eating.",
      },
      {
        title: "Review your own readings",
        description:
          "Share the readings your doctor has asked you to track, and we fine-tune the meals that affect you most.",
      },
    ],
    sampleDay: [
      {
        time: "Breakfast · 8:00 am",
        title: "Steady morning start",
        details:
          "2 pesarattu or millet dosas with thick vegetable sambar and 1 boiled egg or paneer bhurji.",
      },
      {
        time: "Lunch · 1:00 pm",
        title: "Balanced, carb-controlled plate",
        details:
          "Cucumber-carrot salad first, then 1 cup parboiled or red rice with dal, ladies-finger poriyal and curd.",
      },
      {
        time: "Evening · 5:00 pm",
        title: "Steady-energy snack",
        details:
          "Roasted chana or black-chana sundal with unsweetened tea or coffee and 1 small guava.",
      },
      {
        time: "Dinner · by 7:30 pm",
        title: "Light, early dinner",
        details:
          "2 multigrain chapatis or vegetable ragi upma with ridge-gourd kootu and grilled tofu or chicken.",
      },
    ],
    included: [
      "Review of your recent blood reports to guide food choices",
      "Personalised Tamil & Indian meal chart with fruit and snack rules",
      "Eating-out, travel and festival guidance",
      "Daily WhatsApp follow-ups to adjust meals based on the readings you share",
    ],
    faqs: [
      {
        question: "Will I have to stop eating idli, dosa or rice?",
        answer:
          "No. We show you how to pair idli, dosa or a measured portion of rice with fibre and protein, so you can keep your traditional meals.",
      },
      {
        question: "Can I eat fruits if I have diabetes or prediabetes?",
        answer:
          "Yes. Whole fruits like guava, apple, papaya and berries can fit in the right portion and at the right time, paired with nuts or seeds rather than as juice. We also ask you to keep following your doctor’s advice.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}