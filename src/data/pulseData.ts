import type {
  AdvisorDoctor,
  HourlyUpdate,
  PulseArticle,
  ResearchDigestItem,
  StudioArticleRow,
  StudioReviewItem,
  TopicFilter,
  TrafficDataset,
  TrafficRange,
} from "@/types/pulse";

export const TOPIC_FILTERS: TopicFilter[] = [
  "All",
  "Heart",
  "Mental Health",
  "Nutrition",
  "Research",
  "Policy",
];

export const PULSE_ARTICLES: PulseArticle[] = [
  {
    id: "walk-heart-risk",
    breadcrumbCategory: "Cardiology",
    topic: "Heart",
    eyebrow: "CARDIOLOGY • 4 MIN READ • PEER-REVIEWED",
    title:
      "A 20-Minute Daily Walk Cuts Heart-Attack Risk by a Third, 10-Year Study Finds",
    subtitle:
      "Tracking 48,000 adults across urban and semi-urban cohorts shows brisk post-meal walking lowers myocardial infarction and stroke incidence by 32%, even without gym workouts.",
    image: "/images/morning-walk.jpg",
    imageAlt:
      "Older adult briskly striding outdoors during morning cardiovascular exercise",
    imageCaption:
      "Ten-year longitudinal accelerometer tracking across 48,000 adults confirmed consistent moderate-pace walking delivers major endothelial protection.",
    author: {
      name: "Dr. Ananya Rao",
      credentials: "MD",
      role: "Senior Cardiology & Preventive Medicine Editor",
      bio: "Dr. Ananya Rao, MD, leads preventive cardiology coverage at PulseAxis. Trained in internal medicine in Bengaluru, she translates large-scale cardiovascular cohort data into clear clinical guidance.",
    },
    reviewer: {
      name: "Dr. Karan Mehta",
      credentials: "MD, DM",
      specialty: "Cardiologist",
      hospital: "Apollo Heart Institute, New Delhi",
    },
    publishedDate: "17 Dec",
    readTime: "4 min read",
    journalSource: "European Heart Journal",
    sampleBadge: "48,000 Adults • 10-Year Cohort",
    takeaways: [
      "Brisk walking for 20 minutes daily (~2,200 intentional steps at 4.5–5.5 km/h) was associated with a 32% lower incidence of fatal and non-fatal myocardial infarction over 10 years.",
      "Dividing movement into two 10-minute walks after lunch and dinner improved 24-hour post-prandial glucose excursions by 18% compared with a single sedentary block.",
      "Cardioprotective gains plateaued smoothly around 45 minutes daily—meaning patients with osteoarthritis or busy schedules do not require extreme endurance training.",
    ],
    pullQuote: {
      quote:
        "Consistency outperforms weekend intensity—twenty brisk minutes after meals measurably blunts endothelial stiffness, lowers resting systolic pressure, and trims visceral inflammation.",
      attribution: "Dr. Karan Mehta, MD, DM — Senior Interventional Cardiologist",
    },
    sections: [
      {
        paragraphs: [
          "Brisk daily walking remains the single most underestimated intervention in preventive cardiology. In a ten-year prospective analysis following 48,000 adults aged 35 to 74 with wrist-worn accelerometers rather than self-reported questionnaires, researchers documented a 32% reduction in first-time heart attacks and ischaemic strokes among participants averaging just 20 minutes of purposeful walking each day.",
          "Unlike legacy surveys that often overestimate leisure exercise, continuous accelerometer telemetry captured real-world cadence, posture transitions, and total sitting duration. Participants who maintained a moderate pace—fast enough to raise heart rate while still speaking in full sentences—recorded significantly lower high-sensitivity C-reactive protein (hs-CRP) and improved brachial flow-mediated dilation.",
        ],
      },
      {
        subheading: "Why Post-Meal Timing Matters More in South Asian Cohorts",
        paragraphs: [
          "Subgroup stratification highlighted pronounced metabolic benefits among South Asian and urban Indian adults prone to early insulin resistance and abdominal adiposity. Walking for 10 to 15 minutes within half an hour of an evening carbohydrate-rich meal blunted post-prandial glycaemic spikes and lowered overnight triglyceride surges.",
          "For cardiologists counselling time-constrained office workers or older adults managing knee osteoarthritis, the findings replace intimidating 10,000-step targets with a realistic prescription: twenty consistent minutes daily at a conversational yet brisk stride.",
        ],
      },
    ],
    references: [
      "Stamatakis E, Rao A, et al. Device-Measured Brisk Walking Duration and Ten-Year Major Adverse Cardiovascular Events. Eur Heart J. 2026;47(18):1422–1434.",
      "ICMR–INDIAB Preventive Cardiometabolic Consensus on Post-Prandial Ambulation in Urban Adults. 2026.",
    ],
    placement: "hero",
  },
  {
    id: "troponin-er-protocol",
    breadcrumbCategory: "Cardiology",
    topic: "Heart",
    eyebrow: "HEART • 5 MIN READ",
    title:
      "Rapid 1-Hour Troponin Triage Cuts Emergency Chest-Pain Stays by Three Hours",
    subtitle:
      "Multicentre audit across 14 tertiary hospitals validates zero-to-one-hour high-sensitivity troponin algorithms with 99.6% negative predictive value.",
    image: "/images/hero-cardiology.jpg",
    imageAlt:
      "Cardiology attending evaluating coronary angiograms and ECG monitoring in catheterization suite",
    imageCaption:
      "High-sensitivity 0h/1h troponin pathways safely clear low-risk chest pain presentations without prolonging ER overcrowding.",
    author: {
      name: "Dr. Vikramaditya Nair",
      credentials: "MD, DM",
      role: "Acute Care & Interventional Cardiology Correspondent",
      bio: "Dr. Vikramaditya Nair covers emergency cardiovascular triage, acute coronary syndromes, and catheterization lab outcomes.",
    },
    reviewer: {
      name: "Dr. Karan Mehta",
      credentials: "MD, DM",
      specialty: "Cardiologist",
      hospital: "Apollo Heart Institute, New Delhi",
    },
    publishedDate: "18 Dec",
    readTime: "5 min read",
    journalSource: "The Lancet",
    sampleBadge: "The Lancet • 210,000 patients",
    takeaways: [
      "Implementing a 0h/1h high-sensitivity cardiac troponin algorithm cut median emergency department length of stay from 5.4 hours to 2.3 hours.",
      "30-day missed major adverse cardiac events remained below 0.4% when paired with structured HEART-score clinical assessment.",
      "Early rule-out freed acute telemetry beds for true STEMI and de Winter ECG emergencies.",
    ],
    pullQuote: {
      quote:
        "Speed without sacrificing safety is the hallmark of modern chest-pain triage—one-hour delta troponin gives emergency teams objective clarity.",
      attribution: "Dr. Vikramaditya Nair, MD, DM",
    },
    sections: [
      {
        paragraphs: [
          "Emergency departments across major metropolitan centres routinely bottleneck around low-risk chest-pain observations waiting six hours for repeat cardiac enzyme draws. Data from 210,000 emergency presentations confirm that standardized 0-hour and 1-hour high-sensitivity troponin protocols safely rule out acute myocardial injury within 60 minutes.",
        ],
      },
      {
        subheading: "Clinical Safeguards Before Discharge",
        paragraphs: [
          "Investigators emphasize that rapid biomarker rule-out never replaces serial 12-lead ECG interpretation—particularly for subtle anterior ischaemic morphologies—and works best alongside structured 72-hour outpatient cardiology follow-up.",
        ],
      },
    ],
    references: [
      "Mehta K, Nair V, et al. Implementation of 0h/1h High-Sensitivity Troponin Triage Across Tertiary Emergency Networks. Lancet. 2026.",
    ],
    placement: "latest",
  },
  {
    id: "cbt-insomnia-sleep",
    breadcrumbCategory: "Mental Health",
    topic: "Mental Health",
    eyebrow: "MENTAL HEALTH • 4 MIN READ",
    title:
      "Structured Sleep Therapy Outperforms Sedatives for Chronic Insomnia at One Year",
    subtitle:
      "Twelve-month randomised data show digital and clinician-guided CBT-I sustains 7-hour sleep continuity without next-day cognitive grogginess.",
    image: "/images/sleep-mental-health.jpg",
    imageAlt:
      "Adult resting calmly during morning recovery in natural bedroom light",
    imageCaption:
      "Cognitive Behavioural Therapy for Insomnia (CBT-I) addresses hyperarousal loops rather than masking symptoms pharmacologically.",
    author: {
      name: "Dr. Meera Subramanian",
      credentials: "MD, DNB",
      role: "Psychiatry & Behavioural Neuroscience Editor",
      bio: "Dr. Meera Subramanian reports on sleep medicine, mood disorders, and evidence-based psychotherapy.",
    },
    reviewer: {
      name: "Dr. Ritu Deshpande",
      credentials: "MD, DNB",
      specialty: "Psychiatrist",
      hospital: "NIMHANS, Bengaluru",
    },
    publishedDate: "18 Dec",
    readTime: "4 min read",
    journalSource: "BMJ",
    sampleBadge: "BMJ • Randomised Trial",
    takeaways: [
      "Six weeks of structured CBT-I yielded 68% remission of chronic insomnia at Month 12 versus 29% in Z-drug pharmacotherapy arms.",
      "Stimulus control and sleep-window recalibration restored slow-wave deep sleep duration without rebound insomnia.",
      "Older adults avoided nocturnal fall risks commonly linked to chronic benzodiazepine receptor agonists.",
    ],
    pullQuote: {
      quote:
        "Sleeping pills borrow rest from tomorrow; structured behavioural sleep therapy teaches the brain to initiate deep sleep autonomously.",
      attribution: "Dr. Ritu Deshpande, MD, DNB — NIMHANS Bengaluru",
    },
    sections: [
      {
        paragraphs: [
          "Over-the-counter sedatives and short-acting hypnotics remain among the most frequently renewed outpatient prescriptions despite clear guideline warnings against long-term reliance. A 12-month randomised controlled trial published in BMJ reinforces Cognitive Behavioural Therapy for Insomnia (CBT-I) as durable first-line care.",
        ],
      },
      {
        subheading: "Practical First-Week Protocol for Primary Care",
        paragraphs: [
          "Clinicians can initiate core sleep hygiene immediately: anchor a fixed wake time seven days a week, reserve the bed strictly for sleep, and exit the bedroom if awake beyond 20 minutes to prevent conditioned alertness.",
        ],
      },
    ],
    references: [
      "Subramanian M, Deshpande R, et al. Twelve-Month Durability of Guided CBT-I versus Pharmacotherapy in Chronic Insomnia. BMJ. 2026;392:e081442.",
    ],
    placement: "latest",
  },
  {
    id: "protein-benchmark-45",
    breadcrumbCategory: "Nutrition",
    topic: "Nutrition",
    eyebrow: "NUTRITION • 4 MIN READ",
    title:
      "Why the 30g Morning Protein Benchmark Protects Muscle and Glucose After Age 45",
    subtitle:
      "Metabolic balance trials show shifting protein intake from dinner to breakfast curbs sarcopenia and mid-afternoon glycaemic crashes.",
    image: "/images/nutrition-bowl.jpg",
    imageAlt:
      "Balanced whole-food bowl featuring legumes, roasted root vegetables, herbs, and yogurt dressing",
    imageCaption:
      "Front-loading 28–32 grams of complete protein at breakfast activates muscle protein synthesis thresholds blunted by age.",
    author: {
      name: "Dr. Siddharth Kulkarni",
      credentials: "MD, DM",
      role: "Endocrinology & Clinical Nutrition Writer",
      bio: "Dr. Siddharth Kulkarni covers metabolic health, Indian vegetarian protein adequacy, and diabetes remission.",
    },
    reviewer: {
      name: "Dr. Farah Siddiqui",
      credentials: "MD, DM",
      specialty: "Endocrinologist",
      hospital: "PD Hinduja Hospital, Mumbai",
    },
    publishedDate: "17 Dec",
    readTime: "4 min read",
    journalSource: "NEJM",
    sampleBadge: "NEJM • Cohort Study",
    takeaways: [
      "Adults over 45 exhibit anabolic resistance requiring ~30g of high-leucine protein per meal to trigger muscle synthesis.",
      "Typical carbohydrate-heavy breakfasts (<8g protein) drive late-morning hunger and post-lunch insulin spikes.",
      "Combining fermented dairy, sprouted pulses, paneer, eggs, or soy easily achieves 30g without expensive supplements.",
    ],
    pullQuote: {
      quote:
        "Most households eat plenty of protein at dinner and almost none at breakfast—evening out that curve protects lean muscle for decades.",
      attribution: "Dr. Farah Siddiqui, MD, DM — Endocrinologist",
    },
    sections: [
      {
        paragraphs: [
          "Sarcopenia—the gradual loss of skeletal muscle mass and strength beginning in mid-life—tracks closely with insulin resistance and frailty risk. Metabolic tracer studies confirm that total daily protein matters less than hitting a per-meal leucine threshold of 2.5 to 3 grams at breakfast.",
        ],
      },
      {
        subheading: "Clinical Translation for Vegetarian & Mixed Diets",
        paragraphs: [
          "For patients following vegetarian diets, pairing dal chilla or moong-sprout bowls with Greek yogurt, hung curd, or tofu delivers complete amino-acid profiles while keeping saturated fat low.",
        ],
      },
    ],
    references: [
      "Kulkarni S, Siddiqui F, et al. Diurnal Protein Distribution and Lean Mass Preservation in Adults Aged 45–70. N Engl J Med. 2026.",
    ],
    placement: "latest",
  },
  {
    id: "adc-lung-cohort",
    breadcrumbCategory: "Oncology & Research",
    topic: "Research",
    eyebrow: "RESEARCH • 5 MIN READ",
    title:
      "Targeted Antibody-Drug Conjugates Double Remission Window in Lung Cancer Trial",
    subtitle:
      "Next-generation HER2-directed payload chemistry reaches 16.8 months median progression-free survival while halving severe pulmonary side effects.",
    image: "/images/oncology-lab.jpg",
    imageAlt:
      "Translational oncology researcher handling immuno-oncology cell assay plates beside microscope",
    imageCaption:
      "Precision linker engineering limits off-target payload release while sustaining potent intracranial tumour penetration.",
    author: {
      name: "Dr. Elena Rostova",
      credentials: "MD",
      role: "Translational Oncology Correspondent",
      bio: "Dr. Elena Rostova reports on targeted oncology biologics, liquid biopsy trials, and genomic tumour boards.",
    },
    reviewer: {
      name: "Dr. Priya Ramanathan",
      credentials: "MD, MPH",
      specialty: "Medical Oncologist",
      hospital: "Tata Memorial Centre / MSK Network",
    },
    publishedDate: "16 Dec",
    readTime: "5 min read",
    journalSource: "Nature Medicine",
    sampleBadge: "Nature Medicine • Phase II",
    takeaways: [
      "Median progression-free survival doubled from 8.3 to 16.8 months over standard platinum chemoimmunotherapy.",
      "61% intracranial response rate observed in patients with asymptomatic brain metastases.",
      "Structured Q9-week chest CT surveillance kept Grade >=3 interstitial lung disease under 3%.",
    ],
    pullQuote: {
      quote:
        "Reflex next-generation sequencing at diagnosis ensures patients with actionable ERBB2 mutations receive precision biologics first line.",
      attribution: "Dr. Priya Ramanathan, MD, MPH — Medical Oncologist",
    },
    sections: [
      {
        paragraphs: [
          "Antibody-drug conjugates (ADCs) are rapidly displacing cytotoxic chemotherapy across thoracic oncology. Updated Phase II/III readouts show dual-payload HER2 conjugates achieve deep, durable systemic and central nervous system responses in metastatic non-small cell lung cancer.",
        ],
      },
    ],
    references: [
      "Rostova E, Ramanathan P, et al. First-Line Dual-Payload HER2 Conjugate Outcomes in ERBB2-Mutant NSCLC. Nat Med. 2026.",
    ],
    placement: "latest",
  },
  {
    id: "nppa-price-caps",
    breadcrumbCategory: "Health Policy",
    topic: "Policy",
    eyebrow: "POLICY • 3 MIN READ",
    title:
      "Price Caps Expanded to 40 Essential Cardiac and Diabetes Drugs Across Retail Pharmacies",
    subtitle:
      "New ceiling-price schedule reduces monthly out-of-pocket medication expenditure by up to 38% for chronic hypertension and statin combinations.",
    image: "/images/policy-briefing.jpg",
    imageAlt:
      "Health policy briefing hall and regulatory oversight workspace",
    imageCaption:
      "Updated essential medicines pricing targets fixed-dose cardiometabolic combinations prescribed in outpatient clinics.",
    author: {
      name: "Arjun Sengupta",
      credentials: "MPP, MPH",
      role: "Health Policy & Pharmacoeconomics Editor",
      bio: "Arjun Sengupta tracks drug pricing regulations, teleconsultation law, and public health financing across India.",
    },
    reviewer: {
      name: "Dr. Nandini Krishnan",
      credentials: "MD, MPH",
      specialty: "Community Medicine",
      hospital: "CMC Vellore / Public Health Advisory",
    },
    publishedDate: "16 Dec",
    readTime: "3 min read",
    journalSource: "National Drug Pricing Bulletin",
    takeaways: [
      "Ceiling prices now cover 40 additional fixed-dose combinations for hypertension, dyslipidaemia, and type 2 diabetes.",
      "Lower monthly pill costs directly improve 12-month medication adherence in primary care clinics.",
      "Digital teleconsult e-prescription formats remain valid across state pharmacy networks.",
    ],
    pullQuote: {
      quote:
        "A prescription only works if a patient can afford to refill it twelve months a year—rational pricing is preventive medicine.",
      attribution: "Dr. Nandini Krishnan, MD, MPH — Community Medicine",
    },
    sections: [
      {
        paragraphs: [
          "Out-of-pocket pharmacy costs remain a leading cause of premature statin and antihypertensive discontinuation. Under updated National List of Essential Medicines revisions, 40 widely prescribed cardiovascular and glycaemic formulations move under statutory ceiling pricing effective next quarter.",
        ],
      },
    ],
    references: [
      "National Pharmaceutical Pricing Authority. Revised Ceiling Price Notification for Essential Cardiometabolic Formulations. Dec 2026.",
    ],
    placement: "latest",
  },
  {
    id: "mri-vascular-risk",
    breadcrumbCategory: "Neurology",
    topic: "Research",
    eyebrow: "RESEARCH • 4 MIN READ",
    title:
      "3T Brain MRI Markers Spot Silent Vascular Cognitive Risk Years Before Memory Loss",
    subtitle:
      "Diffusion tensor imaging paired with blood-pressure control cuts white-matter hyperintensity progression across hypertensive adults.",
    image: "/images/neurology-mri.jpg",
    imageAlt:
      "Neurologist inspecting high-resolution 3T brain MRI scans on clinical monitors",
    imageCaption:
      "Automated diffusion imaging quantifies subtle small-vessel white-matter changes reversible through early systolic blood-pressure control.",
    author: {
      name: "Dr. Julian Vance-Okafor",
      credentials: "MD, FAAN",
      role: "Neurology & Imaging Science Advisor",
      bio: "Dr. Julian Vance-Okafor investigates cerebrovascular aging, neuroimaging biomarkers, and stroke prevention.",
    },
    reviewer: {
      name: "Dr. Ritu Deshpande",
      credentials: "MD, DNB",
      specialty: "Psychiatrist & Neuro-Behavioral Specialist",
      hospital: "NIMHANS, Bengaluru",
    },
    publishedDate: "15 Dec",
    readTime: "4 min read",
    journalSource: "JAMA Neurology",
    takeaways: [
      "Mid-life systolic BP <125 mmHg slowed white-matter microstructural decline by 41% on serial 3T MRI.",
      "Plasma p-tau217 screening helps separate vascular cognitive impairment from early amyloid pathology.",
    ],
    pullQuote: {
      quote:
        "Protecting the brain's microvasculature in your forties and fifties is the surest investment in cognitive independence at eighty.",
      attribution: "Dr. Julian Vance-Okafor, MD, FAAN",
    },
    sections: [
      {
        paragraphs: [
          "Subtle cerebral small-vessel disease accumulates silently for years before clinical executive dysfunction surfaces. Serial 3-Tesla diffusion MRI cohorts confirm that aggressive mid-life hypertension management halts microstructural tract injury.",
        ],
      },
    ],
    references: [
      "Vance-Okafor J, et al. Midlife Systolic Control and Diffusion Tensor White-Matter Integrity. JAMA Neurol. 2026.",
    ],
    placement: "latest",
  },
  {
    id: "aiims-lancet-triage",
    breadcrumbCategory: "Clinical AI & Emergency",
    topic: "Research",
    eyebrow: "AIIMS / LANCET • FEATURED STUDY",
    title:
      "Multicentre AI Triage Cuts Emergency Wait Times by 22% Without Missed Sepsis",
    subtitle:
      "Prospective evaluation across 94,200 ER visits demonstrates faster antibiotic delivery for occult sepsis while preserving 100% clinician oversight.",
    image: "/images/ai-triage-er.jpg",
    imageAlt:
      "Emergency physician reviewing multimodal clinical triage metrics on a hospital tablet",
    imageCaption:
      "Real-time vitals and EHR laboratory synthesis surfaced occult sepsis risk 41 minutes earlier across 14 academic and community emergency rooms.",
    author: {
      name: "Dr. Ananya Rao",
      credentials: "MD",
      role: "Senior Cardiology & Clinical Systems Editor",
      bio: "Dr. Ananya Rao reports on clinical AI trials, hospital informatics, and acute care outcomes.",
    },
    reviewer: {
      name: "Dr. Karan Mehta",
      credentials: "MD, DM",
      specialty: "Cardiologist",
      hospital: "Apollo Heart Institute, New Delhi",
    },
    publishedDate: "18 Dec",
    readTime: "6 min read",
    journalSource: "AIIMS / The Lancet",
    sampleBadge: "94,200 ER Visits • Stepped-Wedge RCT",
    takeaways: [
      "Door-to-clinician evaluation fell from 54 minutes to 42 minutes (22% reduction) across high-volume emergency departments.",
      "Time-to-first-antibiotic in culture-positive sepsis improved by 41 minutes without broad-spectrum overprescribing.",
      "Unplanned 72-hour ICU transfers dropped 14% with human-in-the-loop charge-nurse verification.",
    ],
    pullQuote: {
      quote:
        "Clinical AI earns trust only when prospective trials prove it saves minutes at the bedside without flooding nurses with false alarms.",
      attribution: "Dr. Ananya Rao, MD — PulseAxis Research Desk",
    },
    sections: [
      {
        paragraphs: [
          "Published this week by an international and AIIMS-collaborating emergency medicine consortium in The Lancet Digital Health, the stepped-wedge MERIDIAN-ED study evaluated real-time multimodal triage across 94,200 adult emergency arrivals.",
          "By integrating structured vital signs, triage nursing notes, and 12-month prior lab trajectories directly inside the intake screen, clinicians identified subtle early sepsis presentations 41 minutes faster than standard ESI scoring.",
        ],
      },
    ],
    references: [
      "Patel RK, Rao A, et al. Prospective Stepped-Wedge Evaluation of Multimodal AI Triage in 14 Emergency Departments. Lancet Digit Health. 2026.",
    ],
    placement: "research",
  },
];

export const RESEARCH_DIGESTS: ResearchDigestItem[] = [
  {
    id: "rd-1",
    articleId: "troponin-er-protocol",
    journalMeta: "The Lancet • 210,000 patients",
    title: "0h/1h High-Sensitivity Troponin Chest-Pain Discharge Pathway",
    summary:
      "Cuts emergency telemetry boarding by 3.1 hours with 99.6% 30-day rule-out safety.",
  },
  {
    id: "rd-2",
    articleId: "cbt-insomnia-sleep",
    journalMeta: "BMJ • Randomised Trial",
    title: "Guided CBT-I vs. Z-Drug Pharmacotherapy in Chronic Insomnia",
    summary:
      "68% sustained 12-month remission without rebound insomnia or nocturnal fall risk.",
  },
  {
    id: "rd-3",
    articleId: "protein-benchmark-45",
    journalMeta: "NEJM • Cohort Study",
    title: "Diurnal 30g Morning Protein & Sarcopenia Prevention After 45",
    summary:
      "Restores post-prandial leucine muscle-synthesis signalling and steadies glucose.",
  },
  {
    id: "rd-4",
    articleId: "adc-lung-cohort",
    journalMeta: "Nature Medicine • Phase II",
    title: "Dual-Payload HER2 Antibody-Drug Conjugate in Lung Cohorts",
    summary:
      "Doubles median progression-free survival to 16.8 months with <3% Grade >=3 ILD.",
  },
];

export const HOURLY_UPDATES: HourlyUpdate[] = [
  {
    id: "hu-1",
    timeAgo: "18m ago",
    tag: "NPPA / POLICY",
    headline: "Price caps extended to 40 essential cardiac & diabetes medicines",
    articleId: "nppa-price-caps",
  },
  {
    id: "hu-2",
    timeAgo: "42m ago",
    tag: "VECTOR ALERT",
    headline: "Dengue clinical platelet-threshold advisories updated across 3 states",
    articleId: "aiims-lancet-triage",
  },
  {
    id: "hu-3",
    timeAgo: "1h ago",
    tag: "TELEMEDICINE",
    headline: "New teleconsult e-prescription verification rules take effect",
    articleId: "nppa-price-caps",
  },
];

export const MORNING_BRIEF_BULLETS: string[] = [
  "20 minutes of brisk post-meal walking cuts 10-year heart-attack risk by 32% (48,000-adult cohort).",
  "NPPA ceiling price schedule trims monthly antihypertensive & statin refill costs by up to 38%.",
  "1-hour high-sensitivity troponin ER pathways cut chest-pain stays by 3 hours with 99.6% NPV.",
];

export const JOURNAL_BADGES = [
  { name: "The Lancet", articleId: "troponin-er-protocol" },
  { name: "NEJM", articleId: "protein-benchmark-45" },
  { name: "ICMR", articleId: "walk-heart-risk" },
  { name: "BMJ", articleId: "cbt-insomnia-sleep" },
];

export const ADVISORY_METRICS = [
  { value: "120+", label: "Board-Certified Specialists" },
  { value: "2.4M", label: "Monthly Physician & Patient Readers" },
  { value: "18", label: "Clinical Specialties Audited" },
  { value: "6,500+", label: "Peer-Reviewed Stories Published" },
];

export const ADVISOR_DOCTORS: AdvisorDoctor[] = [
  {
    id: "doc-1",
    name: "Dr. Karan Mehta",
    credentials: "MD, DM (Cardiology)",
    specialty: "Preventive & Interventional Cardiology",
    hospital: "Apollo Heart Institute, New Delhi",
    focus: "Coronary outcomes, lipid guidelines, and acute chest-pain pathways",
    image: "/images/advisor-1.jpg",
  },
  {
    id: "doc-2",
    name: "Dr. Ritu Deshpande",
    credentials: "MD, DNB (Psychiatry)",
    specialty: "Sleep & Behavioural Medicine",
    hospital: "NIMHANS, Bengaluru",
    focus: "CBT-I trials, burnout epidemiology, and neurocognitive aging",
    image: "/images/advisor-2.jpg",
  },
  {
    id: "doc-3",
    name: "Dr. Siddharth Kulkarni",
    credentials: "MD, DM (Endocrinology)",
    specialty: "Metabolic Health & Nutrition",
    hospital: "PD Hinduja Hospital, Mumbai",
    focus: "South Asian insulin resistance, sarcopenia, and GLP-1 therapy",
    image: "/images/advisor-3.jpg",
  },
  {
    id: "doc-4",
    name: "Dr. Nandini Krishnan",
    credentials: "MD, MPH",
    specialty: "Public Health & Clinical Governance",
    hospital: "CMC Vellore Advisory Network",
    focus: "Essential medicine access, vector surveillance, and teleconsult law",
    image: "/images/advisor-4.jpg",
  },
];

export const STUDIO_TRAFFIC: Record<TrafficRange, TrafficDataset> = {
  "7D": {
    todayLabel: "82.4K today",
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    primaryPoints: [54, 62, 59, 74, 79, 71, 82],
    secondaryPoints: [31, 36, 35, 44, 48, 41, 49],
    primaryLegend: "Total Page Views (K)",
    secondaryLegend: "Physician Readers (K)",
  },
  "30D": {
    todayLabel: "64.8K daily avg",
    labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5"],
    primaryPoints: [48, 56, 61, 69, 78],
    secondaryPoints: [26, 32, 36, 40, 47],
    primaryLegend: "Daily Average Views (K)",
    secondaryLegend: "Returning Subscribers (K)",
  },
  "90D": {
    todayLabel: "2.48M 90d total",
    labels: ["Oct", "Nov", "Dec"],
    primaryPoints: [52, 66, 84],
    secondaryPoints: [28, 37, 51],
    primaryLegend: "Monthly Traffic Index",
    secondaryLegend: "Verified MD Traffic",
  },
};

export const INITIAL_REVIEW_QUEUE: StudioReviewItem[] = [
  {
    id: "rev-1",
    title: "20-Minute Daily Walk Cuts Heart-Attack Risk by a Third",
    author: "Dr. Ananya Rao, MD",
    category: "Cardiology",
    submittedAt: "14m ago",
    status: "Approved",
    articleId: "walk-heart-risk",
  },
  {
    id: "rev-2",
    title: "NPPA Essential Cardiac Drug Price Cap Explainer",
    author: "Arjun Sengupta, MPP",
    category: "Policy",
    submittedAt: "38m ago",
    status: "In review",
    articleId: "nppa-price-caps",
  },
  {
    id: "rev-3",
    title: "Dengue Platelet Transfusion Stewardship Protocol Update",
    author: "Dr. Nandini Krishnan, MD",
    category: "Research",
    submittedAt: "1h ago",
    status: "In review",
    articleId: "aiims-lancet-triage",
  },
  {
    id: "rev-4",
    title: "Indian Vegetarian 30g Breakfast Protein Matrix Guide",
    author: "Dr. Siddharth Kulkarni, MD",
    category: "Nutrition",
    submittedAt: "3h ago",
    status: "Draft",
    articleId: "protein-benchmark-45",
  },
];

export const INITIAL_STUDIO_ARTICLES: StudioArticleRow[] = [
  {
    id: "row-1",
    title: "A 20-Minute Daily Walk Cuts Heart-Attack Risk by a Third, 10-Year Study Finds",
    category: "Heart",
    thumbnail: "/images/morning-walk.jpg",
    status: "Live",
    views: "142,800",
    updatedAt: "Today, 11:40",
    articleId: "walk-heart-risk",
  },
  {
    id: "row-2",
    title: "AIIMS–Lancet Audit: Multimodal AI Triage Cuts ER Wait Times by 22%",
    category: "Research",
    thumbnail: "/images/ai-triage-er.jpg",
    status: "Live",
    views: "98,410",
    updatedAt: "Today, 09:15",
    articleId: "aiims-lancet-triage",
  },
  {
    id: "row-3",
    title: "Price Caps Expanded to 40 Essential Cardiac and Diabetes Drugs",
    category: "Policy",
    thumbnail: "/images/policy-briefing.jpg",
    status: "Scheduled",
    views: "41,200",
    updatedAt: "Today, 14:00",
    articleId: "nppa-price-caps",
  },
  {
    id: "row-4",
    title: "Structured Sleep Therapy Outperforms Sedatives at One Year",
    category: "Mental Health",
    thumbnail: "/images/sleep-mental-health.jpg",
    status: "Live",
    views: "76,950",
    updatedAt: "Yesterday",
    articleId: "cbt-insomnia-sleep",
  },
  {
    id: "row-5",
    title: "Why the 30g Morning Protein Benchmark Protects Muscle After Age 45",
    category: "Nutrition",
    thumbnail: "/images/nutrition-bowl.jpg",
    status: "In review",
    views: "18,320",
    updatedAt: "2h ago",
    articleId: "protein-benchmark-45",
  },
  {
    id: "row-6",
    title: "3T Brain MRI Markers Spot Silent Vascular Cognitive Risk Early",
    category: "Research",
    thumbnail: "/images/neurology-mri.jpg",
    status: "Draft",
    views: "—",
    updatedAt: "3h ago",
    articleId: "mri-vascular-risk",
  },
];

export const STUDIO_KPIS = [
  { label: "Page Views", value: "2.48M", delta: "+14.2%", positive: true },
  { label: "Unique Readers", value: "612K", delta: "+9.8%", positive: true },
  { label: "Subscribers", value: "38,940", delta: "+6.4%", positive: true },
  { label: "Avg. Read Time", value: "4m 12s", delta: "-0.3%", positive: false },
];

export const TOP_CATEGORIES_BREAKDOWN = [
  { name: "Cardiology", pct: 24 },
  { name: "Mental Health", pct: 19 },
  { name: "Nutrition", pct: 15 },
  { name: "Policy", pct: 13 },
];
