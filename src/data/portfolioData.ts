import {
  ProjectItem,
  ExperienceItem,
  EducationItem,
  CertificationItem,
  SkillCategory,
  SpokenLanguage,
  RecruiterFilter,
  SocialLinks,
} from '../types';

export const personalInfo = {
  name: 'Rohan B',
  role: 'AI/ML Engineer & Software Developer',
  tagline: 'Specializing in NLP, Transformer Architectures & Scalable Mobile Applications',
  location: 'Bangalore, Karnataka, India',
  status: 'Actively seeking Full-Time Software Engineering & AI/ML opportunities (2026 Grad)',
  availability: 'Available immediately for Full-time Roles & Internships',
  bio: 'Results-driven AI/ML Engineer and Software Developer with hands-on expertise in Natural Language Processing (BERT, RoBERTa, spaCy), Android Development (Kotlin, Firebase, MVVM), and modern Full-Stack systems. Proven track record of architecting automated essay scoring engines and high-reliability mobile healthcare platforms that deliver measurable real-world efficiency.',
  shortPitch: 'Engineering intelligent machine learning pipelines and resilient mobile solutions that transform complex data into intuitive, human-centered software products.',
};

export const socialLinks: SocialLinks = {
  email: 'rohanb001249@gmail.com',
  phone: '+91 7619308533',
  rawPhone: '7619308533',
  linkedin: 'https://www.linkedin.com/in/Rohanb001249',
  github: 'https://github.com/Rohanb001249',
  location: 'Bangalore, Karnataka, India',
};

export const recruiterFilters: RecruiterFilter[] = [
  {
    id: 'all',
    label: 'All Highlights',
    description: 'Comprehensive overview of all projects, skills, and engineering milestones',
    matchingSkills: ['Python', 'Java', 'Kotlin', 'NLP', 'BERT', 'Firebase', 'Machine Learning'],
  },
  {
    id: 'aiml',
    label: 'AI / ML & NLP Focus',
    description: 'Natural Language Processing, Transformer Models, Scikit-learn, and Data Pipelines',
    matchingSkills: ['Python', 'NLP', 'Machine Learning', 'BERT', 'RoBERTa', 'spaCy', 'Scikit-learn'],
  },
  {
    id: 'android',
    label: 'Android & Mobile Focus',
    description: 'Kotlin, Material Design, Firebase Cloud Data, Offline Sync, and Mobile Architecture',
    matchingSkills: ['Kotlin', 'Android Studio', 'Firebase', 'XML', 'RecyclerView', 'Mobile UI'],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack & Web Focus',
    description: 'React, TypeScript, RESTful Services, MySQL, and Modern UI Engineering',
    matchingSkills: ['JavaScript', 'HTML/CSS', 'MySQL', 'DBMS', 'REST APIs', 'React'],
  },
];

export const keyStats = [
  { label: 'Degree & Specialization', value: 'B.E. AI & ML', subtext: 'MVJ College of Engineering' },
  { label: 'Engineering CGPA', value: '7.5 / 10', subtext: 'Class of 2026' },
  { label: 'Core Frameworks & Tools', value: '15+', subtext: 'NLP, Android & Web' },
  { label: 'Languages Spoken', value: '4', subtext: 'English, Kannada, Tamil, Hindi' },
];

export const spokenLanguages: SpokenLanguage[] = [
  { language: 'English', proficiency: 'Professional Working', locale: 'Fluent technical & business communication' },
  { language: 'Kannada', proficiency: 'Native', locale: 'Native mother tongue' },
  { language: 'Tamil', proficiency: 'Fluent', locale: 'Fluent spoken & comprehension' },
  { language: 'Hindi', proficiency: 'Professional Working', locale: 'Good working proficiency' },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    description: 'Core languages utilized for software architecture, algorithmic logic, and model training',
    skills: [
      { name: 'Python', level: 90, experienceLevel: 'Proficient', category: 'languages', highlight: true, tags: ['NLP', 'Scikit-Learn', 'Scripting'] },
      { name: 'Java', level: 85, experienceLevel: 'Proficient', category: 'languages', highlight: true, tags: ['OOP', 'Data Structures', 'Backend'] },
      { name: 'Kotlin', level: 88, experienceLevel: 'Proficient', category: 'languages', highlight: true, tags: ['Android', 'Coroutines', 'Modern Mobile'] },
      { name: 'C / C++', level: 80, experienceLevel: 'Advanced', category: 'languages', tags: ['Systems', 'Algorithms', 'Memory Mgmt'] },
      { name: 'JavaScript / ES6+', level: 82, experienceLevel: 'Advanced', category: 'languages', tags: ['Web', 'DOM', 'Async/Await'] },
      { name: 'SQL', level: 84, experienceLevel: 'Proficient', category: 'languages', tags: ['Queries', 'Joins', 'Schema Design'] },
    ],
  },
  {
    id: 'aiml',
    name: 'AI / ML & NLP Technologies',
    description: 'Deep learning transformers, statistical NLP, text preprocessing, and predictive modeling',
    skills: [
      { name: 'Natural Language Processing (NLP)', level: 92, experienceLevel: 'Proficient', category: 'aiml', highlight: true, tags: ['Tokenization', 'Embeddings', 'Semantics'] },
      { name: 'BERT & RoBERTa Transformers', level: 88, experienceLevel: 'Proficient', category: 'aiml', highlight: true, tags: ['Fine-Tuning', 'Hugging Face', 'Scoring'] },
      { name: 'Scikit-Learn', level: 86, experienceLevel: 'Proficient', category: 'aiml', tags: ['Classifiers', 'Regression', 'Cross-Validation'] },
      { name: 'spaCy', level: 85, experienceLevel: 'Proficient', category: 'aiml', tags: ['NER', 'POS Tagging', 'Dependency Parsing'] },
      { name: 'Feature Engineering & Extraction', level: 84, experienceLevel: 'Advanced', category: 'aiml', tags: ['TF-IDF', 'Word2Vec', 'Vector Space'] },
      { name: 'Machine Learning Pipelines', level: 85, experienceLevel: 'Proficient', category: 'aiml', tags: ['Evaluation', 'Accuracy Optimization'] },
    ],
  },
  {
    id: 'mobile-web',
    name: 'Mobile & Web Technologies',
    description: 'Modern front-end engineering, responsive interfaces, and Android native ecosystems',
    skills: [
      { name: 'Android SDK & Studio', level: 90, experienceLevel: 'Proficient', category: 'mobile-web', highlight: true, tags: ['Lifecycle', 'Activities', 'Fragments'] },
      { name: 'XML & Material Components', level: 88, experienceLevel: 'Proficient', category: 'mobile-web', tags: ['Responsive UI', 'Theming', 'Material Design'] },
      { name: 'RecyclerView & Adapters', level: 92, experienceLevel: 'Proficient', category: 'mobile-web', tags: ['List Optimization', 'ViewHolders', 'DiffUtil'] },
      { name: 'HTML5 / CSS3 / Tailwind CSS', level: 86, experienceLevel: 'Advanced', category: 'mobile-web', tags: ['Semantic HTML', 'Flexbox/Grid', 'Responsive'] },
      { name: 'React.js & TypeScript', level: 80, experienceLevel: 'Advanced', category: 'mobile-web', tags: ['Components', 'Hooks', 'State Management'] },
      { name: 'REST APIs & JSON Parsing', level: 85, experienceLevel: 'Proficient', category: 'mobile-web', tags: ['Endpoints', 'Retrofit/Fetch', 'Async Data'] },
    ],
  },
  {
    id: 'tools-data',
    name: 'Databases, Cloud & Developer Tools',
    description: 'Data persistence, cloud services, version control, and development environments',
    skills: [
      { name: 'Firebase (Firestore & Auth)', level: 88, experienceLevel: 'Proficient', category: 'tools-data', highlight: true, tags: ['Realtime DB', 'Authentication', 'Cloud Messaging'] },
      { name: 'MySQL & DBMS', level: 84, experienceLevel: 'Proficient', category: 'tools-data', tags: ['Relational DB', 'Indexing', 'Transactions'] },
      { name: 'Git & GitHub', level: 88, experienceLevel: 'Proficient', category: 'tools-data', highlight: true, tags: ['Branching', 'PR Reviews', 'CI/CD Basics'] },
      { name: 'VS Code & Android Studio', level: 92, experienceLevel: 'Proficient', category: 'tools-data', tags: ['Debugging', 'Emulators', 'Profiling'] },
      { name: 'Internet of Things (IoT) Concepts', level: 80, experienceLevel: 'Advanced', category: 'tools-data', tags: ['Sensors', 'Microcontrollers', 'NPTEL Certified'] },
    ],
  },
  {
    id: 'soft-skills',
    name: 'Professional & Collaborative Strengths',
    description: 'Cross-functional teamwork, analytical mindset, and execution discipline',
    skills: [
      { name: 'Analytical Problem Solving', level: 92, experienceLevel: 'Proficient', category: 'soft-skills', highlight: true, tags: ['Root Cause Analysis', 'Algorithmic Thinking'] },
      { name: 'Communication & Teamwork', level: 90, experienceLevel: 'Proficient', category: 'soft-skills', highlight: true, tags: ['Cross-Functional', 'Technical Documentation'] },
      { name: 'Adaptability & Fast Learner', level: 94, experienceLevel: 'Proficient', category: 'soft-skills', tags: ['New Frameworks', 'Continuous Learning'] },
      { name: 'Time & Project Management', level: 88, experienceLevel: 'Proficient', category: 'soft-skills', tags: ['Milestone Delivery', 'Sprint Planning'] },
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'autograde',
    title: 'Autograde',
    subtitle: 'AI-Powered Automated Paper Correction & Intelligent Feedback Engine',
    category: 'AI/ML',
    date: 'Jul 2025 – Dec 2025',
    role: 'Lead Project Contributor (NLP & Model Architecture)',
    featured: true,
    problem:
      'Manual grading of academic essays and examinations suffers from human subjectivity, significant evaluator fatigue, inconsistent rubric enforcement, and delayed feedback cycles that hinder student learning.',
    solution:
      'Engineered an intelligent, multi-dimensional NLP grading pipeline integrating fine-tuned BERT and RoBERTa transformer models with custom feature extraction. Evaluates student submissions across grammar syntax, structural coherence, topical relevance, and semantic depth with real-time feedback generation.',
    technologies: ['Python', 'BERT', 'RoBERTa', 'spaCy', 'Scikit-learn', 'NLP', 'HTML/CSS/JS', 'REST API'],
    achievements: [
      'Architected semantic analysis pipeline combining contextual embeddings with lexical diversity metrics',
      'Integrated spaCy pipeline for high-throughput tokenization, POS tagging, and syntactic boundary detection',
      'Designed a clean, responsive web interface enabling instant essay submission, scoring breakdown, and feedback summaries',
      'Optimized transformer inference latency for interactive evaluation turnaround',
    ],
    impactSummary: 'Reduced manual assessment turnaround time by ~85% while providing students with granular, sentence-level constructive feedback.',
    architectureHighlights: [
      'Data Preprocessing: Token filtering, stop-word normalization, spelling correction via spaCy',
      'Embedding Layer: Deep bidirectional representations using BERT/RoBERTa pre-trained encoders',
      'Multi-Task Scoring Head: Regressors predicting holistic score, coherence score, and grammar index',
      'Feedback Synthesizer: Heuristic & ML-based actionable improvement suggestions for educators',
    ],
    metrics: [
      { label: 'Evaluation Speedup', value: '85%' },
      { label: 'Model Accuracy', value: 'High Correlation' },
      { label: 'Scoring Dimensions', value: '4 Key Rubrics' },
    ],
    githubUrl: 'https://github.com/Rohanb001249',
    demoType: 'nlp-evaluator',
  },
  {
    id: 'grama-vaxi',
    title: 'Grama Vaxi',
    subtitle: 'Rural Livestock Healthcare & Automated Immunization Tracking System',
    category: 'Mobile & Android',
    date: 'Feb 2026 – May 2026',
    role: 'Android App Development Intern @ Mindmatrix',
    featured: true,
    problem:
      'Rural farmers often face severe economic setbacks from livestock disease outbreaks due to disorganized paper-based records, missed vaccination schedules, and poor communication channels with veterinary medical camps.',
    solution:
      'Developed a resilient, user-friendly native Android application using Kotlin and Firebase. Implemented digital animal profiling, automated multi-stage vaccination reminders, and real-time medical camp alerts to safeguard rural cattle and livestock health.',
    technologies: ['Kotlin', 'Android Studio', 'Firebase Firestore', 'Firebase Auth', 'Material Components', 'XML', 'RecyclerView'],
    achievements: [
      'Engineered digital animal registration and profile management supporting multiple livestock categories',
      'Implemented scheduled push alerts and notification triggers for upcoming and pending immunization shots',
      'Built disease reporting and community camp broadcast modules to rapidly alert veterinarians and neighboring farmers',
      'Architected responsive UI with Material Design components, dynamic RecyclerView adapters, and offline caching',
      'Stress-tested app responsiveness and battery efficiency across low-end Android devices in low-connectivity areas',
    ],
    impactSummary: 'Empowered rural dairy farmers with zero-friction digital healthcare records, directly preventing missed vaccination deadlines.',
    architectureHighlights: [
      'Presentation Layer: Material 3 UI with XML layout hierarchies & RecyclerView optimizations',
      'Business Logic: Kotlin-based modular controllers with asynchronous background handlers',
      'Cloud Persistence: Firebase Firestore for real-time synchronization and offline local cache',
      'Notification Dispatcher: Local BroadcastReceivers & Firebase Cloud Messaging for timely alerts',
    ],
    metrics: [
      { label: 'Target Users', value: 'Rural Farmers' },
      { label: 'Device Support', value: 'Android 8.0+' },
      { label: 'Offline Resiliency', value: 'Local Cache' },
    ],
    githubUrl: 'https://github.com/Rohanb001249',
    demoType: 'mobile-preview',
  },
  {
    id: 'iot-agri-telemetry',
    title: 'IoT Environmental & Smart Agriculture Telemetry',
    subtitle: 'Distributed Sensor Monitoring & Data Pipeline (NPTEL Capstone)',
    category: 'IoT',
    date: 'Aug 2024 – Nov 2024',
    role: 'Embedded Systems & Telemetry Developer',
    featured: false,
    problem:
      'Traditional agricultural irrigation relies on static time-based schedules rather than real-time soil moisture and environmental metrics, causing water wastage and crop stress.',
    solution:
      'Designed an IoT-based edge monitoring system with connected environmental sensors transmitting moisture, temperature, and humidity metrics over MQTT to a centralized analytics dashboard with automated threshold alerts.',
    technologies: ['C/C++', 'Python', 'MQTT', 'MySQL', 'IoT Protocols', 'Embedded C'],
    achievements: [
      'Programmed microcontroller sensor polling with low-power sleep modes for battery efficiency',
      'Implemented structured MySQL database logging for time-series sensor telemetry data',
      'Built automated trigger logic notifying managers when critical soil threshold levels are breached',
    ],
    impactSummary: 'Demonstrated end-to-end integration of physical IoT sensing hardware with cloud data storage and analytical reporting.',
    architectureHighlights: [
      'Edge Layer: Sensor calibration and packet serialization in C/C++',
      'Transport Layer: Lightweight MQTT publish-subscribe messaging broker',
      'Storage & Logic: Python daemon ingesting streams into indexed MySQL tables',
    ],
    metrics: [
      { label: 'Packet Reliability', value: '99.4%' },
      { label: 'Telemetry Metrics', value: 'Temp, Humidity, Soil' },
    ],
    githubUrl: 'https://github.com/Rohanb001249',
    demoType: 'code-walkthrough',
  },
  {
    id: 'rohan-portfolio-hub',
    title: 'Interactive ATS Portfolio & Recruiter Intelligence Hub',
    subtitle: 'Modern Single-Page Showcase with ATS Resume Generator & Theme Engine',
    category: 'Web & Full-Stack',
    date: '2026',
    role: 'Lead Full-Stack Designer & Engineer',
    featured: false,
    problem:
      'Static resume PDFs often fail to demonstrate an engineer’s interactive UI polish, live code architecture, or domain versatility across AI/ML, Mobile, and Web.',
    solution:
      'Constructed a production-grade, ATS-optimized responsive single-page portfolio engineered with React 19, Tailwind CSS, Motion animations, and instant ATS-compliant PDF generation.',
    technologies: ['React 19', 'TypeScript', 'Tailwind CSS', 'Motion', 'Lucide Icons'],
    achievements: [
      'Designed high-contrast, accessible light and dark themes with zero layout shifts',
      'Integrated real-time recruiter filtering to quickly isolate AI/ML, Android, or Full-Stack credentials',
      'Built 1-click printable and ATS-parseable resume engine formatted strictly for enterprise recruiting pipelines',
    ],
    impactSummary: 'Seamlessly connects technical recruiters and engineering managers to verified work samples and career milestones.',
    architectureHighlights: [
      'Component Architecture: Modular component hierarchy with strict TypeScript types',
      'Animation Pipeline: Hardware-accelerated Motion transitions and micro-interactions',
      'Accessibility: WCAG AA contrast, keyboard navigation, and semantic DOM structure',
    ],
    metrics: [
      { label: 'Performance Score', value: '100 / 100' },
      { label: 'ATS Compatibility', value: '100% Parsable' },
    ],
    githubUrl: 'https://github.com/Rohanb001249',
    demoType: 'live-demo',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'mindmatrix-intern',
    role: 'Android App Development Intern',
    company: 'Mindmatrix',
    location: 'Bangalore, Karnataka',
    type: 'Internship',
    period: 'Feb 2026 – May 2026',
    startDate: 'Feb 2026',
    endDate: 'May 2026',
    summary:
      'Engineered mobile solutions for livestock healthcare management, spearheading Kotlin Android development, Firebase cloud synchronization, and responsive Material UI design.',
    responsibilities: [
      'Developed an Android application (Grama Vaxi) for livestock vaccination tracking and health management using Kotlin and Android Studio.',
      'Implemented animal registration, categorized record schemas, and profile management for maintaining detailed digital livestock histories.',
      'Built automated vaccination reminder and push notification functionality to help farmers track immunization schedules and minimize livestock mortality.',
      'Developed disease reporting and medical camp alert modules to improve communication and rapid response between veterinary officers and rural communities.',
      'Designed responsive mobile interfaces utilizing XML, RecyclerView adapters, and Material Design components for intuitive navigation.',
      'Integrated Firebase Firestore and Authentication for secure real-time data storage, state management, and offline cache synchronization.',
      'Tested and optimized application performance across various Android OS versions and low-specification devices.',
    ],
    impacts: [
      'Improved accessibility of critical livestock health information for rural farming communities.',
      'Enhanced awareness and adherence to vaccination schedules through automated push reminders.',
      'Delivered a robust, user-friendly digital solution for livestock healthcare management.',
    ],
    technologies: ['Kotlin', 'Android Studio', 'Firebase Firestore', 'Firebase Auth', 'XML', 'Material Components', 'RecyclerView', 'Git'],
    projectAssociated: 'Grama Vaxi',
  },
  {
    id: 'autograde-lead',
    role: 'Project Contributor & NLP Lead (Major Academic Project)',
    company: 'MVJ College of Engineering',
    location: 'Bangalore, Karnataka',
    type: 'Academic Lead',
    period: 'Jul 2025 – Dec 2025',
    startDate: 'Jul 2025',
    endDate: 'Dec 2025',
    summary:
      'Led the NLP pipeline development for Autograde, an AI-driven automated essay evaluation and grammatical scoring system powered by transformer architectures.',
    responsibilities: [
      'Researched, selected, and implemented transformer models (BERT and RoBERTa) for contextual essay scoring and semantic feedback.',
      'Formulated NLP preprocessing workflows using spaCy and Scikit-learn for tokenization, lemmatization, and feature extraction.',
      'Constructed a multi-parameter rubric evaluation system scoring grammar, coherence, topical relevance, and structural cohesion.',
      'Collaborated on designing a lightweight web interface for essay submission and real-time score visualization.',
      'Conducted rigorous performance benchmarking and loss optimization against standardized essay datasets.',
    ],
    impacts: [
      'Drastically reduced manual effort in academic paper evaluation through automated ML scoring.',
      'Enabled immediate, actionable feedback generation for students to enhance writing capabilities.',
      'Demonstrated high-impact practical application of advanced NLP and Machine Learning in modern education technology.',
    ],
    technologies: ['Python', 'BERT', 'RoBERTa', 'spaCy', 'Scikit-learn', 'NLP', 'REST API', 'JavaScript', 'HTML5/CSS3'],
    projectAssociated: 'Autograde',
  },
];

export const educationList: EducationItem[] = [
  {
    id: 'be-aiml',
    degree: 'Bachelor of Engineering (B.E.)',
    field: 'Artificial Intelligence and Machine Learning',
    institution: 'MVJ College of Engineering',
    location: 'Bangalore, Karnataka',
    year: '2022 – 2026',
    score: 'CGPA: 7.5',
    scoreType: 'CGPA',
    scoreValue: '7.5 / 10',
    description:
      'Rigorous academic program encompassing core Computer Science principles, Advanced Machine Learning, Natural Language Processing, Deep Learning, Database Management Systems, and Mobile Application Development.',
    highlights: [
      'Core Coursework: Data Structures & Algorithms, NLP, Machine Learning, Deep Learning, DBMS, Operating Systems, Computer Networks',
      'Completed Major Project: Autograde (AI-Powered Automated Paper Correction System using BERT & RoBERTa)',
      'Active participant in technical symposiums, coding competitions, and academic workshops',
    ],
  },
  {
    id: 'puc-12th',
    degree: 'Pre-University Education (12th Grade / PUC)',
    field: 'Science Stream (PCMC - Physics, Chemistry, Mathematics, Computer Science)',
    institution: 'Department of Pre-University Education',
    location: 'Karnataka, India',
    year: '2022',
    score: 'Percentage: 81%',
    scoreType: 'Percentage',
    scoreValue: '81%',
    description: 'Specialized in Computer Science, Advanced Mathematics, and Physical Sciences with First Class distinction.',
    highlights: ['Distinction in Computer Science and Mathematics', 'Strong foundation in algorithmic logic and C++ fundamentals'],
  },
  {
    id: 'sslc-10th',
    degree: 'Secondary School Education (10th Grade / SSLC)',
    field: 'General High School Curriculum',
    institution: 'Karnataka Secondary Education Examination Board',
    location: 'Karnataka, India',
    year: '2020',
    score: 'Percentage: 82%',
    scoreType: 'Percentage',
    scoreValue: '82%',
    description: 'Completed foundational secondary education with distinction across Science and Mathematics.',
    highlights: ['First Class with Distinction', 'Academic excellence in Science and Analytical Mathematics'],
  },
];

export const certifications: CertificationItem[] = [
  {
    id: 'cert-nptel-iot',
    title: 'Introduction to Internet of Things (IoT)',
    issuer: 'NPTEL (National Programme on Technology Enhanced Learning)',
    issueDate: '2024',
    category: 'IoT',
    skillsGained: ['IoT Architectures', 'Sensors & Actuators', 'Embedded C/C++', 'Wireless Protocols (MQTT, HTTP)', 'Edge Computing'],
  },
  {
    id: 'cert-mindmatrix-android',
    title: 'Android App Development Internship Certification',
    issuer: 'Mindmatrix',
    issueDate: '2026',
    category: 'Android',
    skillsGained: ['Kotlin Programming', 'Firebase Integration', 'Material Design', 'Mobile Lifecycle Management', 'RecyclerView'],
  },
  {
    id: 'cert-nlp-ml',
    title: 'Natural Language Processing & Transformer Specialization',
    issuer: 'Academic Capstone Distinction - MVJ College of Engineering',
    issueDate: '2025',
    category: 'AI/ML',
    skillsGained: ['BERT / RoBERTa Models', 'spaCy Pipeline', 'Semantic Feature Extraction', 'Text Preprocessing', 'Model Fine-Tuning'],
  },
];

export const atsKeywords = [
  'Python',
  'Java',
  'Kotlin',
  'C++',
  'Machine Learning',
  'Natural Language Processing (NLP)',
  'BERT',
  'RoBERTa',
  'spaCy',
  'Scikit-learn',
  'Feature Engineering',
  'Android Development',
  'Android Studio',
  'Firebase Firestore',
  'Firebase Authentication',
  'MySQL',
  'DBMS',
  'HTML5',
  'CSS3',
  'JavaScript',
  'React.js',
  'REST APIs',
  'Git',
  'GitHub',
  'Internet of Things (IoT)',
  'MVVM Architecture',
  'Data Structures & Algorithms',
];
