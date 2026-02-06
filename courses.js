import nebosh from "./src/assets/nebosh.png";
import iosh from "./src/assets/isoh.png";
import osha from "./src/assets/oshaaa.png";
import othmm from "./src/assets/othmm.png";
import iso from "./src/assets/isoo.png";
import nvq from "./src/assets/nvq.jpeg";
import ecom from "./src/assets/ecommerce.jpg";
import appDev from "./src/assets/appdev.jpg";
import trading from "./src/assets/trading.png";
import websiteDevelopment from './src/assets/websiteDevelopment.jpg';
import social from "./src/assets/socialmedia.jpeg";

const data = [
  {
    id: 1,
    title: "NEBOSH LEVEL 3, 6",
    mainTitle: "NEBOSH",
    image: nebosh,
    subcategories: [
      "IGC Level 3 — IG1",
      "IGC Level 3 — IG2",
      "IGC — Closing Interview",
      "IDIP Level 6 — IA, IB, IC, ID2",
    ],
    description:
      "NEBOSH offers globally recognized qualifications in occupational health and safety. The IGC Level 3 combines an open-book exam (IG1) with a practical risk assessment (IG2) and a closing interview, while the Level 6 International Diploma (IDIP) advances knowledge through three written units and a project-based application.",
    details: {
      programs: [
        {
          name: "IGC IG1 — Open Book Exam",
          duration: "~2 hours",
          format: "Open-book written assessment",
          assessment: [
            "Open-book exam requiring applied understanding (not copy/paste)",
          ],
          keyTopics: [
            "Core health & safety principles",
            "Legislation & responsibilities",
            "Hazard identification",
            "Risk assessment and control measures",
            "Safe systems of work",
          ],
          timeline: "Results typically released 2.5–3 months after exam date",
          resitPolicy:
            "If IG1 is failed, candidates may resit the IG1 exam without retaking the entire course",
          certification:
            "Contributes to NEBOSH International General Certificate (with IG2)",
        },
        {
          name: "IGC IG2 — Practical Risk Assessment",
          duration: "Up to 2 weeks to complete",
          format: "Practical assessment and report submission",
          assessment: [
            "Conduct a workplace risk assessment (or provided scenario)",
            "Submit a detailed report with findings and recommended controls",
          ],
          keyTopics: [
            "Hazard spotting and evaluation",
            "Risk rating and prioritization",
            "Control selection using hierarchy of controls",
            "Action planning and reporting",
          ],
          timeline: "Results typically released 2.5–3 months after submission",
          resitPolicy:
            "If IG2 is failed, candidates may resubmit IG2 without retaking IG1",
          certification:
            "With IG1, leads to the NEBOSH International General Certificate",
        },
        {
          name: "IGC — Closing Interview",
          duration: "~15–20 minutes",
          format: "Verification interview (post-assessment)",
          assessment: [
            "Brief discussion to confirm understanding and authenticity of submitted work",
          ],
          timeline: "Part of post-assessment verification window",
        },
        {
          name: "IDIP Level 6 — Unit IA (International H&S Management)",
          format: "Written exam (essay-based)",
          assessment: [
            "Essay-style responses demonstrating depth of understanding",
          ],
          keyTopics: [
            "International H&S management principles",
            "Law, policy, leadership",
            "Strategy and performance monitoring",
          ],
          timeline: "Results typically 3–4 months after exam",
          resitPolicy:
            "Failed unit IA can be resat independently",
          certification:
            "Counts toward NEBOSH International Diploma upon passing all units",
        },
        {
          name: "IDIP Level 6 — Unit IB (Hazardous Agents)",
          format: "Written exam (short and long answers)",
          keyTopics: [
            "Chemical, biological, physical, and ergonomic risks",
            "Exposure and control strategies",
          ],
          timeline: "Results typically 3–4 months after exam",
          resitPolicy:
            "Failed unit IB can be resat independently",
        },
        {
          name: "IDIP Level 6 — Unit IC (Workplace Safety & Health Management)",
          format: "Written exam (case studies and scenarios)",
          keyTopics: [
            "Developing and managing safety systems",
            "Risk assessments and emergency planning",
          ],
          timeline: "Results typically 3–4 months after exam",
          resitPolicy:
            "Failed unit IC can be resat independently",
        },
        {
          name: "IDIP Level 6 — Unit ID2 (Practical Application)",
          format: "Project-based assessment",
          assessment: [
            "Real-world workplace project (e.g., comprehensive risk assessment or H&S plan)",
          ],
          timeline: "Results typically 3–4 months from submission",
          resitPolicy:
            "If ID2 is failed, the project can be resubmitted per NEBOSH policy",
          certification:
            "NEBOSH International Diploma awarded after all units are passed",
        },
      ],
    },
    fee: "500 RS",
  },
  {
    id: 2,
    title: "IOSH LEVEL 2",
    mainTitle: "IOSH",
    image: iosh,
    subcategories: [
      "IOSH Working Safely",
      "IOSH Managing Safely",
    ],
    description:
      "IOSH offers internationally recognized health and safety training. Working Safely (1 day) builds essential awareness for all staff, while Managing Safely (3 days) equips supervisors and managers to assess risk, investigate incidents, and meet legal responsibilities. Available online, in‑person, or hybrid.",
    details: {
      programs: [
        {
          name: "IOSH Working Safely",
          duration: "1 day (6 hours)",
          format: "In-person, online, or hybrid",
          assessment: [
            "Multiple-choice exam at the end of the course",
            "Practical assessment: complete a basic workplace risk assessment",
          ],
          certification: "Awarded upon successful completion of both assessments",
          validity: "Lifetime",
          refresh: "Recommended refresh every 3 years to stay updated with current practices",
          timeline: "Certificate typically awarded immediately after successful completion",
          resitPolicy: "Resits may be allowed depending on the training provider's policy",
        },
        {
          name: "IOSH Managing Safely",
          duration: "3 days (20 hours)",
          format: "In-person, online, or hybrid",
          assessment: [
            "Written exam: Multiple-choice questions",
            "Practical project: risk assessment or safety improvement plan",
          ],
          certification: "Awarded upon successful completion of both assessments",
          validity: "3 years",
          refresh: "Managing Safely Refresher (1 day) or maintain CPD activities",
          timeline: "Certificate usually awarded within 2–3 weeks after successful completion",
          resitPolicy: "Failed components can be retaken within a specified period (often within 3 months)",
        },
      ],
    },
    fee: "500 RS",
  },
  {
    id: 3,
    title: "OSHA LEVEL 2",
    mainTitle: "OSHA",
    image: osha,
    subcategories: [
      "OSHA 30-Hour Construction",
      "OSHA 30-Hour General Industry",
      "OSHA 58-Hour Construction Safety & Health",
      "OSHA 58-Hour General Industry Safety",
    ],
    description:
      "OSHA training equips supervisors and workers with essential knowledge to identify, prevent, and respond to workplace hazards across construction and general industry. Programs range from foundational 30-hour certificates to advanced 58-hour safety leadership.",
    details: {
      programs: [
        {
          name: "OSHA 30-Hour Construction",
          duration: "30 hours (4–5 days or spread over several weeks)",
          keyTopics: [
            "Introduction to OSHA",
            "Fall protection",
            "Scaffolding and ladders",
            "Personal Protective Equipment (PPE)",
            "Excavation and trenching safety",
            "Electrical hazards",
            "Fire safety",
            "Hazard communication (HAZCOM)",
            "Handling hazardous materials",
          ],
          assessment: [
            "End-of-course exam (multiple-choice)",
            "Interactive lessons and quizzes (no practical exam required)",
          ],
          certification:
            "OSHA 30-Hour Construction Certification awarded upon passing the exam; valid for life (staying current is recommended)",
          audience:
            "Supervisors, managers, and workers in the construction industry",
          timeline:
            "Certificate typically issued within 2–4 weeks after course completion",
          resitPolicy:
            "If the exam is failed, retake options depend on the provider (resit the test or retake the course)",
        },
        {
          name: "OSHA 30-Hour General Industry",
          duration: "30 hours (4–5 days or spread over several weeks)",
          keyTopics: [
            "Introduction to OSHA",
            "Electrical safety",
            "Machine guarding",
            "Hazard communication (HAZCOM)",
            "Personal Protective Equipment (PPE)",
            "Fire protection and prevention",
            "Ergonomics",
            "Workplace health hazards",
          ],
          assessment: [
            "End-of-course exam (multiple-choice)",
            "Case studies and quizzes (no practical exam required)",
          ],
          certification:
            "OSHA 30-Hour General Industry Certification upon passing; valid for life (refresh knowledge periodically)",
          audience:
            "Supervisors, managers, and safety officers in general industry sectors",
          timeline:
            "Certificate typically issued within 2–4 weeks after course completion",
          resitPolicy:
            "Provider-dependent retake/resit options if the exam is failed",
        },
        {
          name: "OSHA 58-Hour Construction Safety and Health",
          duration: "58 hours (typically spread over several weeks)",
          keyTopics: [
            "Advanced OSHA standards for construction",
            "Safety management techniques",
            "Hazard identification and risk assessment",
            "Site safety programs",
            "Safety audits and inspections",
            "Emergency response procedures",
            "Detailed hazard analysis",
          ],
          assessment: [
            "End-of-course exam (multiple-choice and practical application)",
            "Project-based assessments applying learning to real construction scenarios",
          ],
          certification:
            "OSHA 58-Hour Construction Safety and Health Certification awarded upon successful completion",
          audience:
            "Safety managers, supervisors, and professionals overseeing large construction projects",
          timeline:
            "Certificate generally issued within 3–4 weeks after course completion",
          resitPolicy:
            "Resit exam or submit additional assignments if components are not passed (per provider policy)",
        },
        {
          name: "OSHA 58-Hour General Industry Safety",
          duration: "58 hours (typically spread over several weeks)",
          keyTopics: [
            "Advanced OSHA standards for general industry",
            "Safety management techniques",
            "Identifying and controlling industrial health hazards",
            "Workplace inspections",
            "Safety audits and assessments",
            "Ergonomics in general industry",
          ],
          assessment: [
            "End-of-course exam (multiple-choice and practical application)",
            "Project-based assessments focused on real-world general industry issues",
          ],
          certification:
            "OSHA 58-Hour General Industry Safety Certification upon successful completion",
          audience:
            "Safety managers, directors, and supervisors in manufacturing, healthcare, warehousing, and related sectors",
          timeline:
            "Certificate generally issued within 3–4 weeks after course completion",
          resitPolicy:
            "Resit options or additional assignments permitted for failed components (provider-specific)",
        },
      ],
    },
    duration: "30 or 58 hours (program dependent)",
    fee: "500 RS",
  },
  {
    id: 4,
    title: "OTHM LEVELS 3–8",
    mainTitle: "OTHM",
    image: othmm,
    subcategories: [
      "Level 3",
      "Level 4",
      "Level 5",
      "Level 6",
      "Level 7",
      "Level 8",
    ],
    description:
      "OTHM is a UK awarding organization recognized by Ofqual, offering qualifications from Level 3 to Level 8 across business, management, hospitality, IT and more. Programs equip learners with practical skills and knowledge for career advancement and global recognition.",
    details: {
      programs: [
        {
          name: "Level 3 (Equivalent to A-Levels)",
          duration: "Typically 6–12 months",
          keyTopics: [
            "Business, Management, Marketing, IT, Hospitality (foundations)",
          ],
          audience: "School leavers, young adults, or individuals looking to upskill",
        },
        {
          name: "Level 4 (Equivalent to HNC)",
          duration: "Typically 12–18 months",
          keyTopics: [
            "Business Management, Marketing, Hospitality Management (deeper understanding)",
          ],
          audience:
            "Learners who completed Level 3 or with some work experience",
        },
        {
          name: "Level 5 (Equivalent to HND)",
          duration: "Typically 18–24 months",
          keyTopics: [
            "Strategic Business Management, Advanced Marketing, International Business, Hospitality",
          ],
          audience:
            "Individuals in or aspiring to management roles",
        },
        {
          name: "Level 6 (Equivalent to Bachelor's)",
          duration: "Typically 24–36 months",
          keyTopics: [
            "Strategic Planning, Business Strategy, International Marketing, Leadership, Hospitality",
          ],
          audience:
            "Professionals seeking progression into leadership positions",
        },
        {
          name: "Level 7 (Equivalent to Master's)",
          duration: "Typically 12–24 months",
          keyTopics: [
            "Strategic Management, Advanced Business Leadership, Organizational Development",
          ],
          audience:
            "Senior managers and executives aiming to enhance leadership capabilities",
        },
        {
          name: "Level 8 (Equivalent to Doctorate)",
          duration: "Typically 24–36 months",
          keyTopics: [
            "Advanced Strategic Leadership, Research Methods, Corporate Governance",
          ],
          audience:
            "Senior executives and directors developing top-level strategic expertise",
        },
      ],
    },
    duration: "6–36 months (level dependent)",
    fee: "500 RS",
  },
  {
    id: 5,
    title: "ISO - IRCA APPROVED",
    mainTitle: "ISO",
    image: iso,
    subcategories: [
      "ISO 9001",
      "ISO 14001",
      "ISO 45001",
      "ISO 27001",
      "ISO 22000",
      "ISO 50001",
      "ISO 13485",
    ],
    description:
      "ISO standards help organizations improve quality, safety, security, environmental performance, and efficiency. We support full lifecycle implementation from gap analysis to certification, across QMS, EMS, OHS, ISMS, FSMS, EnMS, and Medical Devices QMS.",
    details: {
      programs: [
        {
          name: "ISO 9001 — Quality Management System (QMS)",
          duration: "Typically 6–12 months (implementation + certification)",
          keyTopics: [
            "Leadership and engagement",
            "Risk-based thinking",
            "Process approach and performance evaluation",
            "Customer focus and continual improvement",
          ],
          assessment: [
            "Internal audits and management review",
            "External audit by certification body",
          ],
          audience:
            "Organizations in any sector aiming to improve quality and operational efficiency",
          certification:
            "Certification awarded after successful external audit; typically valid 3 years with surveillance audits",
        },
        {
          name: "ISO 14001 — Environmental Management System (EMS)",
          duration: "Typically 6–12 months",
          keyTopics: [
            "Environmental aspects and impacts",
            "Compliance obligations and objectives",
            "Operational control and emergency preparedness",
            "Continual environmental performance improvement",
          ],
          assessment: [
            "Internal audits and objective setting",
            "External certification audit",
          ],
          audience: "Organizations reducing environmental impact and improving sustainability",
          certification:
            "Certification after passing external audit; 3-year cycle with surveillance",
        },
        {
          name: "ISO 45001 — Occupational Health & Safety (OHSMS)",
          duration: "Typically 6–12 months",
          keyTopics: [
            "Hazard identification and risk assessment",
            "Worker participation and consultation",
            "Legal compliance and continual improvement",
          ],
          assessment: [
            "Risk assessments, internal audits, OHS objectives",
            "External audit by certification body",
          ],
          audience: "Any organization aiming to improve worker health and safety",
          certification:
            "Certification awarded after successful external audit",
        },
        {
          name: "ISO 27001 — Information Security (ISMS)",
          duration: "Typically 6–18 months (depends on scope and complexity)",
          keyTopics: [
            "Risk assessment and treatment",
            "Annex A controls (access, crypto, ops security, etc.)",
            "Policies, asset and incident management",
          ],
          assessment: [
            "Risk assessments and control implementation",
            "External certification audit",
          ],
          audience:
            "Organizations handling sensitive data, SaaS/IT, finance, healthcare, public sector",
          certification:
            "Certification awarded after external audit; 3-year cycle with surveillance",
        },
        {
          name: "ISO 22000 — Food Safety (FSMS)",
          duration: "Typically 6–12 months",
          keyTopics: [
            "HACCP principles and PRPs",
            "Supply chain and traceability",
            "Regulatory compliance and verification",
          ],
          assessment: [
            "Hazard analysis and control planning",
            "External audit by certification body",
          ],
          audience:
            "Food manufacturers, processors, distributors, retailers, and catering",
          certification: "Certification awarded after audit",
        },
        {
          name: "ISO 50001 — Energy Management (EnMS)",
          duration: "Typically 6–12 months",
          keyTopics: [
            "Energy reviews and baselines",
            "Energy performance indicators (EnPIs)",
            "Objectives, targets, and optimization",
          ],
          assessment: [
            "Internal audits and energy performance monitoring",
            "External certification audit",
          ],
          audience: "Organizations aiming to improve energy efficiency and reduce costs",
          certification: "Certification awarded after passing audit",
        },
        {
          name: "ISO 13485 — Medical Devices QMS",
          duration: "Typically 6–12 months",
          keyTopics: [
            "Regulatory requirements and compliance",
            "Product lifecycle and design control",
            "Risk management and validation",
          ],
          assessment: [
            "Internal audits and product realization controls",
            "External audit by certification body",
          ],
          audience: "Medical device manufacturers and related services",
          certification: "Certification awarded after audit",
        },
      ],
    },
    duration: "6–18 months typical implementation",
    fee: "500 RS",
  },
  {
    id: 6,
    title: "NVQ Level 3, Level 6",
    mainTitle: "NVQ",
    image: nvq,
    subcategories: ["Level 1", "Level 2", "Level 3", "Level 4", "Level 5", "Level 6", "Level 7"],
    description:
      "NVQs are work-based qualifications recognizing real workplace competence. Available from Level 1 to Level 7, they focus on practical skills, evidence portfolios, and assessor reviews—without formal exams—enabling progression from entry roles to senior leadership.",
    details: {
      programs: [
        {
          name: "Level 1 (Entry-Level)",
          duration: "Typically 6–12 months",
          keyTopics: [
            "Basic job skills and workplace introduction",
            "Simple task performance and safety awareness",
          ],
          audience:
            "School leavers and those with minimal work experience entering the workforce",
          assessment: [
            "Portfolio of evidence from real work",
            "Assessor observations/reviews",
            "No formal exams",
          ],
        },
        {
          name: "Level 2 (Equivalent to GCSEs)",
          duration: "Typically 12–18 months",
          keyTopics: [
            "Job-specific practical skills",
            "Customer service, health & safety, communication",
          ],
          audience:
            "Individuals developing competence for entry-level roles (retail, hospitality, construction, etc.)",
          assessment: [
            "Portfolio of evidence",
            "Assessor reviews; no exams",
          ],
        },
        {
          name: "Level 3 (Equivalent to A-Levels)",
          duration: "Typically 18–24 months",
          keyTopics: [
            "Advanced skills and complex processes",
            "Team leadership, planning, problem-solving",
          ],
          audience:
            "Supervisors, team leaders, or those seeking greater responsibility",
          assessment: [
            "Work-based portfolio and observations",
            "No formal exams",
          ],
        },
        {
          name: "Level 4 (Equivalent to HNC)",
          duration: "Typically 18–24 months",
          keyTopics: [
            "Business strategy and managing teams",
            "Compliance and specialist practice",
          ],
          audience: "Managers and specialists seeking advanced competence",
          assessment: [
            "Portfolio of evidence and assessor reviews",
          ],
        },
        {
          name: "Level 5 (Equivalent to HND)",
          duration: "Typically 24–36 months",
          keyTopics: [
            "Advanced leadership and strategic management",
            "Financial planning and performance",
          ],
          audience: "Senior managers and advanced practitioners",
          assessment: ["Portfolio and professional discussion"],
        },
        {
          name: "Level 6 (Equivalent to Bachelor's)",
          duration: "Typically 24–36 months",
          keyTopics: [
            "Strategic management practices",
            "Organizational leadership and change",
          ],
          audience:
            "Senior executives, directors, or those targeting strategic roles",
          assessment: ["Portfolio-based assessment; no formal exams"],
        },
        {
          name: "Level 7 (Equivalent to Master's)",
          duration: "Typically 24–36 months",
          keyTopics: [
            "Advanced strategic leadership and research",
            "High-level organizational development",
          ],
          audience:
            "Directors and senior executives seeking top-level expertise",
          assessment: ["Evidence portfolio, assessor review, professional discussion"],
        },
      ],
    },
    duration: "6–36 months (level dependent)",
    fee: "500 RS",
  },
  {
    id: 7,
    title: "Ecommerce",
    mainTitle: "Ecommerce",
    image: ecom,
    subcategories: ["Amazon", "Shopify"],
    description:
      "Amazon and Shopify are leading e-commerce platforms. Amazon offers a massive marketplace and FBA logistics for rapid scale, while Shopify lets you build a fully branded store with deep customization and multi-channel selling.",
    details: {
      programs: [
        {
          name: "Amazon — Training & Services",
          format: "Marketplace setup, FBA, advertising, and operations",
          keyTopics: [
            "Global reach across 20+ marketplaces",
            "Fulfillment by Amazon (FBA) — storage, shipping, returns, support",
            "Seller Central — listings, orders, analytics, performance",
            "Prime access and conversion benefits",
            "Advertising: Sponsored Products & Brands",
            "Fees overview: referral, subscription, fulfillment",
          ],
          audience:
            "Entrepreneurs and brands seeking quick market access and logistics at scale",
          timeline:
            "Onboarding can be immediate; growth timelines vary by product and strategy",
        },
        {
          name: "Shopify — Training & Services",
          format: "Store build, customization, payments, apps, and growth",
          keyTopics: [
            "No-code store builder with themes and drag-and-drop editing",
            "Shopify Payments and third-party gateways",
            "App Store integrations (inventory, analytics, marketing)",
            "Mobile-optimized storefronts",
            "Shipping tools, labels, and 3PL integrations",
            "Multi-channel sales (IG/FB, marketplaces, POS)",
            "SEO, email, and discount engines",
          ],
          audience:
            "Businesses prioritizing brand control, customization, and multichannel growth",
          timeline:
            "Launch in days; scaling via apps, marketing, and operations over time",
        },
      ],
    },
    duration: "6 weeks to 12 months (track dependent)",
    fee: "500 RS",
  },
  {
    id: 8,
    title: "App Development",
    mainTitle: "App Development",
    image: appDev,
    subcategories: [
      "Beginners",
      "Android",
      "iOS",
      "Cross-Platform",
      "Advanced Full-Stack Mobile",
    ],
    description:
      "Learn to build mobile apps for iOS and Android, from fundamentals to full-stack mobile engineering. Courses cover native, cross-platform, cloud, APIs, security, testing, and publishing.",
    details: {
      programs: [
        {
          name: "Mobile App Development for Beginners",
          duration: "Typically 6–8 weeks",
          keyTopics: [
            "Intro to mobile platforms (iOS vs Android)",
            "Basic UI/UX principles",
            "Setting up Xcode and Android Studio",
            "Your first app (Hello World)",
          ],
          audience: "Beginners and aspiring mobile developers",
        },
        {
          name: "Android App Development",
          duration: "Typically 3–6 months",
          keyTopics: [
            "Kotlin/Java and Android components",
            "Android Studio, SDKs, and architecture",
            "User input, dynamic UI, and navigation",
            "APIs, databases (Room), and cloud services",
            "Publishing on Google Play",
          ],
          audience: "Learners specializing in Android development",
        },
        {
          name: "iOS App Development",
          duration: "Typically 3–6 months",
          keyTopics: [
            "Swift, Xcode, UIKit and SwiftUI",
            "App architecture and navigation",
            "Push notifications and camera integration",
            "Debugging, testing, and performance",
            "Publishing on the App Store",
          ],
          audience: "Aspiring iOS developers with basic programming knowledge",
        },
        {
          name: "Cross-Platform App Development",
          duration: "Typically 3–6 months",
          keyTopics: [
            "React Native / Flutter setup",
            "Shared UI and device APIs (camera, GPS)",
            "State management and navigation",
            "Building and testing for both platforms",
            "Publishing on both stores",
          ],
          audience:
            "Developers who want one codebase for iOS and Android or coming from web dev",
        },
        {
          name: "Advanced App Development (Full-Stack Mobile)",
          duration: "Typically 6–12 months",
          keyTopics: [
            "Cloud platforms (Firebase/AWS/GCP)",
            "Databases (SQLite, Realm, Firestore)",
            "API integration and data handling",
            "AuthN/AuthZ, security and CI/CD",
            "Testing and performance optimization",
          ],
          audience:
            "Developers aiming to master end-to-end mobile app delivery",
        },
      ],
    },
    duration: "6 weeks to 12 months (track dependent)",
    fee: "500 RS",
  },
  {
    id: 9,
    title: "Trading",
    mainTitle: "Trading",
    image: trading,
    subcategories: [
      "Intro to Trading",
      "Technical Analysis",
      "Fundamental Analysis",
      "Forex Trading",
      "Advanced Strategies",
      "Crypto Trading",
      "Risk Management",
      "Copy Trading & Live Trading",
    ],
    description:
      "Learn trading across markets (stocks, forex, commodities, crypto) with structured courses from beginner to advanced. Apply learning with our copy trading and live trading services for real-time insights.",
    details: {
      programs: [
        {
          name: "Introduction to Trading for Beginners",
          duration: "Typically 2–4 weeks",
          keyTopics: [
            "Financial markets and instruments",
            "Asset classes: stocks, forex, commodities, crypto",
            "Basic technical analysis (charts, trends, indicators)",
            "Risk management fundamentals",
            "Trading platforms and tools",
          ],
          audience: "Beginners entering financial markets",
        },
        {
          name: "Technical Analysis for Trading",
          duration: "Typically 4–6 weeks",
          keyTopics: [
            "Candlestick patterns and chart analysis",
            "Support/resistance, moving averages",
            "Oscillators (RSI, MACD)",
            "Fibonacci retracements and trendlines",
            "Indicator-based strategies",
          ],
          audience: "Intermediates seeking chart-driven strategies",
        },
        {
          name: "Fundamental Analysis for Trading",
          duration: "Typically 6–8 weeks",
          keyTopics: [
            "Financial statements (P&L, balance sheet, cash flow)",
            "Economic indicators (GDP, inflation, jobs)",
            "Central bank policy and rates",
            "Global events and news trading",
          ],
          audience: "Traders focusing on macro and fundamentals",
        },
        {
          name: "Forex Trading Course",
          duration: "Typically 6–8 weeks",
          keyTopics: [
            "FX market structure and participants",
            "Currency pairs and sessions",
            "Technical and fundamental analysis in FX",
            "Leverage, margin, and risk",
            "Scalping, day and swing strategies",
          ],
          audience: "Individuals interested in currency markets",
        },
        {
          name: "Advanced Trading Strategies",
          duration: "Typically 8–12 weeks",
          keyTopics: [
            "Advanced charting and multi-timeframe analysis",
            "Algorithmic/quant concepts",
            "Professional risk management",
            "Portfolio design and diversification",
            "Market psychology and execution",
          ],
          audience: "Experienced traders refining edge",
        },
        {
          name: "Cryptocurrency Trading Course",
          duration: "Typically 4–6 weeks",
          keyTopics: [
            "Blockchain and crypto basics",
            "Crypto TA/FA and market structure",
            "Wallets, exchanges, security",
            "Crypto-specific strategies",
          ],
          audience: "Traders interested in digital assets",
        },
        {
          name: "Risk Management in Trading",
          duration: "Typically 3–4 weeks",
          keyTopics: [
            "Position sizing and leverage",
            "Stops/targets and R-multiples",
            "Portfolio diversification",
            "Risk psychology and rules",
          ],
          audience: "All traders focused on capital preservation",
        },
        {
          name: "Copy Trading Services",
          format: "Follow top-performing traders; trades mirror in your account",
          keyTopics: [
            "Selecting traders by performance and risk",
            "Automated mirroring and risk alignment",
            "Learning by observing strategies",
          ],
          audience: "Beginners and passive investors",
        },
        {
          name: "Live Trading Services",
          format: "Live webinars and real-time market analysis",
          keyTopics: [
            "Real-time decision making",
            "Interactive Q&A with professionals",
            "Applying strategy to current markets",
          ],
          audience: "All traders seeking hands-on guidance",
        },
      ],
    },
    duration: "2–12 weeks (course dependent)",
    fee: "500 RS",
  },
  {
    id: 10,
    title: "Website Development",
    mainTitle: "Website Development",
    image: websiteDevelopment,
    subcategories: [
      "Intro to Web Dev",
      "Front-End",
      "Back-End",
      "Full-Stack",
      "E-commerce Dev",
      "Security & Maintenance",
      "Professional Services",
    ],
    description:
      "Build modern websites and web apps—from HTML/CSS/JS basics to full-stack development. We also deliver global website development services: custom builds, e-commerce, SEO, maintenance, and security.",
    details: {
      programs: [
        {
          name: "Introduction to Website Development",
          duration: "Typically 4–6 weeks",
          keyTopics: [
            "HTML, CSS, JavaScript basics",
            "Website structure and layouts",
            "Static pages and design principles",
            "Tools: editors and browsers",
          ],
          audience: "Beginners and aspiring web developers",
        },
        {
          name: "Front-End Web Development",
          duration: "Typically 6–8 weeks",
          keyTopics: [
            "HTML5/CSS3 advanced",
            "Responsive design (mobile-first)",
            "JavaScript and DOM",
            "Frameworks (e.g., Bootstrap)",
            "Intro to Git/GitHub",
          ],
          audience: "Learners specializing in UI/UX and client-side dev",
        },
        {
          name: "Back-End Web Development",
          duration: "Typically 8–12 weeks",
          keyTopics: [
            "Server-side: Node.js/PHP/Python",
            "Databases: MySQL, MongoDB, PostgreSQL",
            "Server deployment and management",
            "RESTful APIs, auth and security",
          ],
          audience: "Developers targeting server-side skills",
        },
        {
          name: "Full-Stack Web Development",
          duration: "Typically 12–16 weeks",
          keyTopics: [
            "MERN stack (React, Node, Express, MongoDB)",
            "Front-end frameworks (React/Angular/Vue)",
            "Auth (JWT/OAuth) and deployment",
            "Cloud basics (AWS/GCP)",
          ],
          audience: "Aspiring full-stack developers",
        },
        {
          name: "E-commerce Website Development",
          duration: "Typically 6–8 weeks",
          keyTopics: [
            "Shopify/WooCommerce/Magento setups",
            "Payment gateways (Stripe/PayPal)",
            "Products, carts, and secure checkout",
            "E-commerce UX and conversions",
          ],
          audience: "Entrepreneurs and devs building online stores",
        },
        {
          name: "Website Security and Maintenance",
          duration: "Typically 4–6 weeks",
          keyTopics: [
            "SSL, HTTPS, and security best practices",
            "Defenses: SQLi, XSS, and hardening",
            "Backups and recovery",
            "Performance optimization",
          ],
          audience: "Developers and site owners focused on safety",
        },
        {
          name: "Professional Website Development Services",
          format: "Custom builds, redesigns, upgrades, and global delivery",
          keyTopics: [
            "Custom websites and complex web apps",
            "E-commerce solutions and integrations",
            "Responsive, mobile-first design",
            "SEO and performance optimization",
            "Maintenance, security, and support",
          ],
          audience: "Businesses and organizations worldwide",
        },
      ],
    },
    duration: "4–16 weeks (track dependent)",
    fee: "500 RS",
  },
  {
    id: 11,
    title: "Digital Marketing",
    mainTitle: "Digital Marketing",
    image: social,
    subcategories: [
      "Intro to Digital Marketing",
      "SEO",
      "Social Media Marketing",
      "PPC Advertising",
      "Content Marketing",
      "Email Marketing",
      "Analytics",
      "Advanced Strategies",
      "Professional Services",
    ],
    description:
      "Master digital marketing across SEO, SMM, PPC, content, email, and analytics. We also provide global managed marketing services to drive traffic, leads, and ROI.",
    details: {
      programs: [
        {
          name: "Introduction to Digital Marketing",
          duration: "Typically 4–6 weeks",
          keyTopics: [
            "Channels: SEO, PPC, Social, Email, Content",
            "Audience research and targeting",
            "Google Analytics basics",
            "SEO fundamentals and social campaign setup",
          ],
          audience: "Beginners and upskillers",
        },
        {
          name: "Search Engine Optimization (SEO)",
          duration: "Typically 6–8 weeks",
          keyTopics: [
            "Keyword research",
            "On-page (titles, metas, URLs)",
            "Off-page (backlinks, social signals)",
            "Technical SEO (speed, mobile)",
            "Local SEO and GMB",
            "Analytics and measurement",
          ],
          audience: "Specialists and site owners improving organic reach",
        },
        {
          name: "Social Media Marketing (SMM)",
          duration: "Typically 6–8 weeks",
          keyTopics: [
            "Facebook/Instagram/Twitter/LinkedIn basics",
            "Strategy, content creation, and calendars",
            "Paid social ads and targeting",
            "Analytics and performance tracking",
            "Influencer marketing",
          ],
          audience: "SMM managers and business owners",
        },
        {
          name: "Pay-Per-Click (PPC) Advertising",
          duration: "Typically 4–6 weeks",
          keyTopics: [
            "Google Ads and Meta Ads setup",
            "Bidding and targeting",
            "Ad copy and landing pages",
            "Tracking, ROI, and A/B testing",
          ],
          audience: "Marketers running paid campaigns",
        },
        {
          name: "Content Marketing",
          duration: "Typically 6–8 weeks",
          keyTopics: [
            "Content strategy and formats (blogs, video, podcasts)",
            "SEO for content and distribution",
            "Measurement and lead funnels",
          ],
          audience: "Brands building organic growth",
        },
        {
          name: "Email Marketing",
          duration: "Typically 4–6 weeks",
          keyTopics: [
            "List building and segmentation",
            "Copywriting and templates",
            "Automation and drip campaigns",
            "A/B testing and analytics",
          ],
          audience: "Teams focused on lifecycle and retention",
        },
        {
          name: "Digital Marketing Analytics",
          duration: "Typically 4–6 weeks",
          keyTopics: [
            "Setup and tagging (GA/UTM)",
            "Traffic and behavior analysis",
            "Social and PPC ROI measurement",
            "CRO and reporting",
          ],
          audience: "Marketers optimizing with data",
        },
        {
          name: "Advanced Digital Marketing Strategies",
          duration: "Typically 8–12 weeks",
          keyTopics: [
            "Advanced SEO/SEM",
            "Automation and influencer programs",
            "Retargeting and remarketing",
            "Data-driven decision making",
            "Advanced content and email tactics",
          ],
          audience: "Experienced marketers scaling impact",
        },
        {
          name: "Professional Digital Marketing Services",
          format: "Managed SEO, SMM, PPC, Email, CRO, and analytics",
          keyTopics: [
            "SEO and content programs",
            "Social strategy and ads",
            "PPC campaigns across Google/Bing/Meta",
            "Email automation and CRM integration",
            "CRO, analytics, and reporting",
          ],
          audience: "Startups to enterprises seeking growth",
        },
      ],
    },
    duration: "4–12 weeks (course dependent)",
    fee: "500 RS",
  },
];

export default data;
