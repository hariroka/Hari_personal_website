export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  workMode?: string;
  current?: boolean;
  summary?: string;
  responsibilities: string[];
  projects?: string[];
  technologies?: string[];
};

export type SkillGroup = {
  id: string;
  title: string;
  subtitle: string;
  icon: "shield" | "cpu" | "activity" | "git" | "sparkles";
  badge?: string;
  note?: string;
  skills: string[];
};

export type ProjectCategory =
  | "All"
  | "Fintech & Remittance"
  | "Enterprise & E-Discovery"
  | "Energy & Risk Management"
  | "Workflow & Automation";

export type ProjectItem = {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, "All">;
  industry: string;
  testingDomain: string;
  description: string;
  technologies: string[];
};

export type LeadershipPillar = {
  id: string;
  title: string;
  description: string;
  icon: "compass" | "alert" | "users" | "rocket" | "trending" | "layers";
};

export type CertificationItem = {
  id: string;
  title: string;
  issuer: string;
  location?: string;
  category: "Certification" | "Training" | "Membership";
  verifyUrl?: string;
};

export type PhilosophyPrinciple = {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "check" | "book" | "users" | "eye" | "heart";
};

export const PERSONAL_INFO = {
  brand: "HARI ROKA.",
  name: "Hari Bahadur Roka",
  shortName: "Hari Roka",
  initials: "HR",
  title:
    "QA Test Lead | Senior QA Engineer | Quality Engineering & Automation Specialist",
  heroLabel: "SOFTWARE QUALITY ENGINEERING | QA LEADERSHIP",
  heroHeadlineLines: [
    "Building Quality.",
    "Driving Confidence.",
    "Delivering Better Software.",
  ],
  heroDescription:
    "With 9+ years of experience in software quality engineering, I help organisations build reliable products through strategic testing, automation, engineering collaboration, and continuous quality improvement.",
  supportingDescription:
    "I'm a Software Quality Engineering professional with 9+ years of experience helping teams deliver reliable, scalable, and high-quality software products. My expertise spans QA leadership, test automation, API testing, fintech applications, mobile testing, performance testing, and AI-assisted quality engineering.",
  experienceYears: 9,
  location: "Lalitpur, Nepal",
  email: "hariroka2044@gmail.com",
  phone: "+977-9851114293",
  phoneHref: "tel:+9779851114293",
  linkedinUrl: "https://www.linkedin.com/in/hariroka/",
  facebookUrl: "https://www.facebook.com/pravatjungroka/",
  resumePath: "/Hari-Bahadur-Roka-Resume.pdf",
  resumeFileName: "Hari-Bahadur-Roka-Resume.pdf",
  profileImage: "/profile-placeholder.svg",
  footerTagline: "Building Quality. Driving Confidence.",
  availabilityLabel: "Open to international remote leadership & QA consulting",
};

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Leadership", href: "#leadership" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const HERO_HIGHLIGHTS = [
  { label: "Experience", value: "9+ Years Experience" },
  { label: "Focus", value: "QA Leadership" },
  { label: "Engineering", value: "Test Automation" },
  { label: "Domains", value: "Fintech & Enterprise Systems" },
];

export const ABOUT_CONTENT = {
  heading: "More Than Testing. Engineering Quality.",
  paragraphs: [
    "I'm Hari Bahadur Roka, a Software Quality Engineering professional with more than nine years of experience across fintech, e-discovery, and sustainable energy technology.",
    "Throughout my career, I have worked across manual testing, automation testing, API testing, mobile applications, performance testing, and quality engineering leadership.",
    "I enjoy working closely with product managers, developers, designers, and DevOps teams to identify risks early, improve testing processes, and ensure reliable software releases.",
    "My professional approach combines technical expertise, analytical thinking, ownership, collaboration, and continuous improvement.",
  ],
  highlights: [
    {
      title: "Quality Engineering",
      description:
        "End-to-end testing discipline across web, mobile, API, performance, security, and release readiness.",
      icon: "shield" as const,
    },
    {
      title: "Automation Engineering",
      description:
        "Designing maintainable test suites and frameworks using Playwright, Cypress, Selenium, NUnit, and CI/CD pipelines.",
      icon: "code" as const,
    },
    {
      title: "QA Strategy & Leadership",
      description:
        "Driving test planning, risk-based coverage, defect triage, stakeholder communication, and team mentoring.",
      icon: "compass" as const,
    },
    {
      title: "Continuous Improvement",
      description:
        "Refining workflows, shift-left feedback loops, documentation, and emerging AI-assisted QA practices.",
      icon: "trending" as const,
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "testing",
    title: "Testing Expertise",
    subtitle: "Comprehensive validation across web, mobile, and enterprise systems",
    icon: "shield",
    skills: [
      "Functional Testing",
      "Regression Testing",
      "Integration Testing",
      "End-to-End Testing",
      "Smoke Testing",
      "Sanity Testing",
      "Exploratory Testing",
      "UAT",
      "Security Testing",
      "Performance Testing",
      "Cross-browser Testing",
      "Mobile Application Testing",
    ],
  },
  {
    id: "automation",
    title: "Automation Engineering",
    subtitle: "Maintainable UI and E2E frameworks built for fast release cycles",
    icon: "cpu",
    skills: [
      "Playwright",
      "Cypress",
      "Selenium",
      "NUnit",
      "TestNG",
      "JavaScript / TypeScript",
      "Python",
      "Page Object Model",
      "Test Automation Frameworks",
    ],
  },
  {
    id: "api-performance",
    title: "API & Performance",
    subtitle: "Backend contract verification and system resilience testing",
    icon: "activity",
    skills: [
      "Postman",
      "REST API Testing",
      "API Validation",
      "JMeter",
      "Load Testing",
      "Stress Testing",
    ],
  },
  {
    id: "devops-tools",
    title: "DevOps & Engineering Tools",
    subtitle: "Delivery pipelines, traceability, and defect lifecycle management",
    icon: "git",
    skills: [
      "Git",
      "Jenkins",
      "CI/CD",
      "Jira",
      "Test Management",
      "Test Reporting",
      "Defect Management",
    ],
  },
  {
    id: "ai-qa",
    title: "AI-Assisted Quality Engineering",
    subtitle: "Active learning and exploration of intelligent QA workflows",
    icon: "sparkles",
    badge: "Ongoing Development",
    note: "Presented as an area of active professional development and ongoing exploration alongside core QA engineering fundamentals.",
    skills: [
      "Claude Code",
      "AI-assisted test case generation",
      "AI-powered automation workflows",
      "Playwright MCP",
      "AI Agent-based testing concepts",
      "Automated test analysis and debugging",
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "fundo-loans",
    role: "Quality Assurance Test Lead",
    company: "Fundo Loans Pty Ltd, Australia",
    location: "Remote",
    period: "December 2025 – Present",
    workMode: "Remote",
    current: true,
    responsibilities: [
      "Lead end-to-end QA activities for fintech web and mobile applications.",
      "Design, execute, and maintain test plans and test cases.",
      "Perform functional, regression, integration, smoke, sanity, exploratory, and UAT testing.",
      "Collaborate with product managers, developers, designers, and DevOps teams.",
      "Manage defects through Jira.",
      "Perform API testing using Postman.",
      "Support automation initiatives using Playwright.",
      "Perform cross-browser, responsive, and mobile compatibility testing.",
      "Validate staging and production deployments.",
      "Coordinate code merges and staging deployments for QA validation.",
    ],
    technologies: ["Playwright", "Postman", "Jira", "Web & Mobile QA", "CI/CD"],
  },
  {
    id: "vanilla-lead",
    role: "Lead Quality Assurance Engineer",
    company: "Vanilla Transtechnor Pvt Ltd (previously EightSquare Pvt. Ltd)",
    location: "Kathmandu, Nepal",
    period: "July 2024 – December 2025",
    responsibilities: [
      "Create and maintain comprehensive test plans and test cases.",
      "Lead functional, regression, integration, performance, and security testing.",
      "Improve automation coverage and testing efficiency.",
      "Monitor QA metrics and defect trends.",
      "Lead defect triage and QA status meetings.",
      "Handle escalated quality issues.",
      "Mentor and develop junior QA engineers.",
      "Promote quality standards and collaborative QA practices.",
    ],
    technologies: [
      "Test Strategy",
      "Automation",
      "Performance Testing",
      "Security Testing",
      "Defect Triage",
    ],
  },
  {
    id: "velorona",
    role: "QA Automation Mentor",
    company: "Velorona, Dallas, United States",
    location: "Remote",
    period: "April 2024 – July 2024",
    workMode: "Part-Time Remote",
    responsibilities: [
      "Established QA strategies, documentation, defect management, and traceability processes.",
      "Set up Playwright automation with CI/CD and reporting.",
      "Mentored QA interns.",
      "Led test planning, coverage, and risk-based testing.",
      "Advised developers on shift-left testing and unit testing.",
      "Supported quality metrics and risk analysis.",
    ],
    technologies: [
      "Playwright",
      "CI/CD",
      "Risk-Based Testing",
      "Shift-Left QA",
      "Mentoring",
    ],
  },
  {
    id: "vanilla-senior",
    role: "Senior Quality Assurance Engineer",
    company: "Vanilla Transtechnor Pvt Ltd (previously EightSquare Pvt. Ltd)",
    location: "Kathmandu, Nepal",
    period: "August 2021 – June 2024",
    responsibilities: [
      "Prepared test plans and testing documentation.",
      "Tested Android and iOS applications.",
      "Performed API testing.",
      "Executed load and stress testing using JMeter.",
      "Developed automation scripts using Cypress and Selenium, as well as Playwright with JavaScript.",
      "Supported production systems.",
      "Coordinated development tasks and client requirement discussions.",
      "Mentored junior QA engineers.",
      "Prepared root cause analysis (RCA) documentation.",
    ],
    projects: [
      "MMP",
      "M1Remit",
      "LiveChat",
      "MM Remit",
      "EremitPay eKYC (OCR)",
      "EnrichMoney",
    ],
    technologies: [
      "Playwright",
      "Cypress",
      "Selenium",
      "JMeter",
      "Android & iOS",
      "API Testing",
    ],
  },
  {
    id: "eightsquare-senior",
    role: "Senior Quality Assurance Engineer",
    company: "EightSquare Pvt Ltd",
    location: "Kathmandu, Nepal",
    period: "February 2019 – July 2021",
    responsibilities: [
      "Engaged with clients to clarify and finalize project requirements.",
      "Executed regression testing following each software release.",
      "Performed mobile application testing across Android and iOS platforms.",
      "Executed load and stress testing using JMeter and API testing for fintech platforms.",
      "Prepared and executed automation scripts using Cypress, Selenium, and Playwright.",
      "Provided production support, root cause analysis, and coaching for junior QA members.",
    ],
    projects: [
      "MMP",
      "M1Remit",
      "LiveChat",
      "MM Remit",
      "EremitPay eKYC (OCR)",
      "EnrichMoney",
    ],
    technologies: [
      "Cypress",
      "Selenium",
      "Playwright",
      "JMeter",
      "API Testing",
      "Mobile QA",
    ],
  },
  {
    id: "nepasoft",
    role: "Quality Control Engineer",
    company: "Nepasoft Pvt. Ltd.",
    location: "Kathmandu, Nepal",
    period: "December 2017 – February 2019",
    responsibilities: [
      "Performed regression testing.",
      "Prepared and maintained test cases and user manuals.",
      "Executed and maintained NUnit automation scripts.",
      "Supported software builds and releases.",
    ],
    projects: [
      "VenioOne e-Discovery",
      "VOD",
      "Ricoh",
      "OKTA Platform",
      "File Processing",
    ],
    technologies: ["NUnit", "Regression Testing", "Desktop & Web QA", "Release Support"],
  },
  {
    id: "pioneer",
    role: "Associate Software Test Engineer",
    company: "Pioneer Solutions Pvt. Ltd.",
    location: "Kathmandu, Nepal",
    period: "March 2017 – November 2017",
    responsibilities: [
      "Reviewed requirements and testing documentation.",
      "Created test designs, test cases, and test data.",
      "Executed test cases and reported defects.",
      "Defined defect severity and priority.",
      "Performed performance testing using JMeter.",
      "Prepared testing reports.",
    ],
    projects: [
      "TRMTracker",
      "RECTracker",
      "KENKKO",
      "PNM",
      "Santa Fe",
      "FasTracker",
      "Xcel Energy",
    ],
    technologies: ["JMeter", "Test Design", "Defect Triage", "Test Reporting"],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Fintech & Remittance",
  "Enterprise & E-Discovery",
  "Energy & Risk Management",
  "Workflow & Automation",
];

export const PROJECTS: ProjectItem[] = [
  // Category 1: Fintech & Remittance
  {
    id: "fundo-loans",
    name: "Fundo Loans",
    category: "Fintech & Remittance",
    industry: "Fintech Lending",
    testingDomain: "Web, Mobile, API & Release QA",
    description:
      "End-to-end QA leadership covering functional, regression, integration, exploratory, UAT, API validation, Playwright automation support, and staging/production verification.",
    technologies: ["Playwright", "Postman", "Jira", "Web & Mobile"],
  },
  {
    id: "mmp",
    name: "MMP",
    category: "Fintech & Remittance",
    industry: "Fintech & Remittance",
    testingDomain: "Web, Mobile, API & Performance QA",
    description:
      "Comprehensive regression, mobile compatibility, API validation, and load testing supporting remittance platform release cycles.",
    technologies: ["Cypress", "Selenium", "JMeter", "API Testing"],
  },
  {
    id: "m1remit",
    name: "M1Remit",
    category: "Fintech & Remittance",
    industry: "Digital Remittance",
    testingDomain: "Android, iOS, API & Regression QA",
    description:
      "Cross-platform mobile and web testing alongside test planning, defect triage, and root cause analysis for cross-border remittance workflows.",
    technologies: ["Android & iOS", "API Testing", "Playwright", "JMeter"],
  },
  {
    id: "mm-remit",
    name: "MM Remit",
    category: "Fintech & Remittance",
    industry: "Digital Remittance",
    testingDomain: "End-to-End & Release Testing",
    description:
      "Structured test case design, release regression execution, and production issue verification across remittance modules.",
    technologies: ["Selenium", "Cypress", "API Testing", "JMeter"],
  },
  {
    id: "eremitpay-ekyc",
    name: "EremitPay eKYC",
    category: "Fintech & Remittance",
    industry: "Fintech & Identity (OCR)",
    testingDomain: "Mobile, Integration & OCR Validation",
    description:
      "Quality validation for mobile eKYC and OCR-assisted onboarding workflows, focusing on accuracy checks, negative paths, and cross-device stability.",
    technologies: ["Android & iOS", "API Testing", "Regression QA"],
  },
  {
    id: "enrichmoney",
    name: "EnrichMoney",
    category: "Fintech & Remittance",
    industry: "Fintech & Payments",
    testingDomain: "Functional, Mobile & Performance QA",
    description:
      "End-to-end manual, API, mobile, and performance testing across fintech platform releases with production support and documentation.",
    technologies: ["Playwright", "JMeter", "Android & iOS", "API Testing"],
  },

  // Category 2: Enterprise & E-Discovery
  {
    id: "venioone",
    name: "VenioOne",
    category: "Enterprise & E-Discovery",
    industry: "Legal Tech & E-Discovery",
    testingDomain: "Desktop, Web & Automation QA",
    description:
      "Regression testing, test case design, user manual updates, and NUnit automation script maintenance across desktop and web e-discovery builds.",
    technologies: ["NUnit", "Regression Testing", "Desktop & Web"],
  },
  {
    id: "okta-platform",
    name: "OKTA Platform",
    category: "Enterprise & E-Discovery",
    industry: "Enterprise Software",
    testingDomain: "Integration & Release Testing",
    description:
      "Release verification, structured test execution, and documentation support for platform integration builds.",
    technologies: ["NUnit", "Test Documentation", "Release QA"],
  },
  {
    id: "ricoh",
    name: "Ricoh",
    category: "Enterprise & E-Discovery",
    industry: "Enterprise Web Platform",
    testingDomain: "Web Regression & Functional QA",
    description:
      "Functional and regression test execution across web application builds along with defect verification and user documentation.",
    technologies: ["Web QA", "Regression Testing", "NUnit"],
  },
  {
    id: "vod",
    name: "VOD",
    category: "Enterprise & E-Discovery",
    industry: "E-Discovery (On-Demand)",
    testingDomain: "On-Demand Platform Validation",
    description:
      "Test plan execution, regression validation after builds, and build readiness verification for on-demand delivery workflows.",
    technologies: ["Test Cases", "Regression Testing", "Build Support"],
  },
  {
    id: "file-processing",
    name: "File Processing",
    category: "Enterprise & E-Discovery",
    industry: "Enterprise Data Processing",
    testingDomain: "Data & Workflow Testing",
    description:
      "Validation of file processing workflows, regression coverage across releases, and defect documentation for engineering follow-up.",
    technologies: ["Regression Testing", "Test Cases", "Release Support"],
  },

  // Category 3: Energy & Risk Management
  {
    id: "trmtracker",
    name: "TRMTracker",
    category: "Energy & Risk Management",
    industry: "Energy & Commodity Risk",
    testingDomain: "Functional & Performance QA",
    description:
      "Master risk management project involving requirements review, test design, test data preparation, defect prioritization, and JMeter performance testing.",
    technologies: ["JMeter", "Test Design", "Defect Management"],
  },
  {
    id: "rectracker",
    name: "RECTracker",
    category: "Energy & Risk Management",
    industry: "Renewable Energy Tracking",
    testingDomain: "Functional & Reporting QA",
    description:
      "Structured test execution, defect severity classification, and testing report preparation aligned with project test plans.",
    technologies: ["Test Cases", "JMeter", "Test Reporting"],
  },
  {
    id: "kenkko",
    name: "KENKKO",
    category: "Energy & Risk Management",
    industry: "Energy & Risk Management",
    testingDomain: "System & Test Case Execution",
    description:
      "Requirement walkthrough participation, test data setup, and structured defect reporting against defined QA procedures.",
    technologies: ["Test Design", "Test Data", "Defect Tracking"],
  },
  {
    id: "pnm",
    name: "PNM",
    category: "Energy & Risk Management",
    industry: "Energy & Utilities",
    testingDomain: "Functional & Regression QA",
    description:
      "Requirements verification, test execution, and QA reporting supporting energy risk management workflows.",
    technologies: ["Test Cases", "Regression QA", "Test Reporting"],
  },
  {
    id: "santa-fe",
    name: "Santa Fe",
    category: "Energy & Risk Management",
    industry: "Energy & Risk Management",
    testingDomain: "Test Execution & Defect Lifecycle",
    description:
      "Creation and execution of test scenarios, severity/priority assignment, and documentation of test outcomes.",
    technologies: ["Test Cases", "Defect Lifecycle", "QA Standards"],
  },
  {
    id: "fastracker",
    name: "FasTracker",
    category: "Energy & Risk Management",
    industry: "Energy & Risk Management",
    testingDomain: "Functional & Process QA",
    description:
      "End-to-end validation against documented testing procedures, test data preparation, and walkthrough reviews.",
    technologies: ["Test Design", "Test Data", "Test Reporting"],
  },
  {
    id: "xcel-energy",
    name: "Xcel Energy",
    category: "Energy & Risk Management",
    industry: "Energy & Utilities",
    testingDomain: "Enterprise QA & Verification",
    description:
      "Execution of test plans, defect logging with severity and priority classification, and standardized QA reporting.",
    technologies: ["Test Cases", "JMeter", "Test Reporting"],
  },

  // Category 4: Workflow & Automation
  {
    id: "playwright-frameworks",
    name: "Playwright Automation Frameworks",
    category: "Workflow & Automation",
    industry: "Quality Engineering",
    testingDomain: "UI & E2E Test Automation",
    description:
      "Designing and supporting scalable Playwright automation suites using Page Object Model patterns, structured reporting, and maintainable test architecture.",
    technologies: ["Playwright", "JavaScript / TypeScript", "Page Object Model"],
  },
  {
    id: "cicd-automation",
    name: "CI/CD Automation Initiatives",
    category: "Workflow & Automation",
    industry: "DevOps & Release Engineering",
    testingDomain: "Continuous Testing & Reporting",
    description:
      "Integrating automated test execution into CI/CD pipelines with clear reporting, traceability, and staging validation checkpoints before release.",
    technologies: ["CI/CD", "Jenkins", "Git", "Playwright"],
  },
  {
    id: "workflow-validation",
    name: "Workflow Testing & Process Validation",
    category: "Workflow & Automation",
    industry: "Cross-Industry QA",
    testingDomain: "QA Strategy & Traceability",
    description:
      "Establishing structured test planning, defect management, shift-left reviews, and risk-based testing workflows to strengthen engineering collaboration.",
    technologies: ["Jira", "Risk-Based Testing", "Test Management"],
  },
];

export const LEADERSHIP_PILLARS: LeadershipPillar[] = [
  {
    id: "qa-strategy",
    title: "QA Strategy",
    description:
      "Develop structured testing strategies based on product requirements, business risks, and release objectives.",
    icon: "compass",
  },
  {
    id: "risk-based",
    title: "Risk-Based Testing",
    description:
      "Prioritise testing activities based on business impact, technical complexity, and potential customer risks.",
    icon: "alert",
  },
  {
    id: "team-leadership",
    title: "Team Leadership",
    description:
      "Mentor QA engineers, distribute testing responsibilities, and improve team collaboration.",
    icon: "users",
  },
  {
    id: "release-management",
    title: "Release Management",
    description:
      "Coordinate QA validation, defect triage, staging verification, and production release readiness.",
    icon: "rocket",
  },
  {
    id: "process-improvement",
    title: "Process Improvement",
    description:
      "Improve test documentation, defect reporting, automation coverage, and QA workflows.",
    icon: "trending",
  },
  {
    id: "shift-left",
    title: "Shift-Left Testing",
    description:
      "Encourage early QA involvement in requirements analysis, development discussions, and acceptance criteria reviews.",
    icon: "layers",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Computer Application (BCA)",
  institution: "Dr. C.V. Raman University",
  location: "Bilaspur, India",
  year: "2016",
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "secure-coding",
    title: "Secure Coding",
    issuer: "Cybrary",
    category: "Certification",
    verifyUrl:
      "https://app.cybrary.it/courses/api/certificate/CC-5d493da6-576f-4934-aaa0-e146ad465e7b/view",
  },
  {
    id: "sql-database",
    title: "SQL Database",
    issuer: "SoloLearn",
    category: "Certification",
    verifyUrl: "https://www.sololearn.com/certificates/CT-5BACHZYW",
  },
  {
    id: "html-web-design",
    title: "HTML Web Design",
    issuer: "SoloLearn",
    category: "Certification",
    verifyUrl: "https://www.sololearn.com/certificates/CT-TF4DHR4K",
  },
  {
    id: "pmo-membership",
    title: "Membership Certificate",
    issuer: "PMO Global Institute",
    category: "Membership",
    verifyUrl:
      "https://app.pmoglobalinstitute.org/MemberShip/81595_Certificate.pdf",
  },
  {
    id: "qa-training",
    title: "Quality Assurance Training",
    issuer: "Broadway Infosys Nepal",
    location: "Tinkune, Kathmandu, Nepal",
    category: "Training",
  },
  {
    id: "hardware-networking",
    title: "Hardware & Networking",
    issuer: "National Web College",
    location: "Kathmandu, Nepal",
    category: "Training",
  },
  {
    id: "web-designing",
    title: "Web Designing",
    issuer: "Skill Information Technology Land",
    location: "Barahisthan, Bhaktapur",
    category: "Training",
  },
];

export const PHILOSOPHY_QUOTE =
  "Quality is not just about finding bugs. It's about preventing problems, improving collaboration, and building products that people can trust.";

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    id: "quality-first",
    title: "Quality First",
    description:
      "Treating quality as a foundational engineering discipline built into every stage of delivery.",
    icon: "shield",
  },
  {
    id: "ownership",
    title: "Ownership & Accountability",
    description:
      "Taking end-to-end responsibility for test readiness, risk transparency, and reliable releases.",
    icon: "check",
  },
  {
    id: "continuous-learning",
    title: "Continuous Learning",
    description:
      "Evolving with modern automation frameworks, engineering practices, and AI-assisted QA workflows.",
    icon: "book",
  },
  {
    id: "collaboration",
    title: "Collaboration",
    description:
      "Partnering openly with product, engineering, design, and DevOps teams to solve issues early.",
    icon: "users",
  },
  {
    id: "risk-awareness",
    title: "Risk Awareness",
    description:
      "Focusing effort where technical complexity and business or customer impact are highest.",
    icon: "eye",
  },
  {
    id: "customer-centric",
    title: "Customer-Centric Thinking",
    description:
      "Evaluating software behavior from the perspective of real users who rely on it daily.",
    icon: "heart",
  },
];
