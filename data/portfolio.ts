export type ProjectCategory =
  | "Computer Vision"
  | "Machine Learning & NLP"
  | "AI & Agents"
  | "Data Analytics";

export type Project = {
  id: string;
  number: string;
  name: string;
  category: ProjectCategory;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  demoUrl: string;
  demoNote?: string;
  repositoryUrl: string;
  visualType: "face" | "kprit" | "churn" | "sky" | "f1" | "chief" | "fakenews";
  highlight?: string;
};

export type SkillCategory = {
  id: string;
  category: string;
  icon: "code" | "database" | "brain" | "sparkles" | "eye" | "wrench";
  description: string;
  items: string[];
};

export const portfolio = {
  name: "S. Manik Rathnam",
  initials: "MR",
  role: "Data Science Engineer | Machine Learning | Artificial Intelligence",
  headline: "Building Intelligence Through Data & AI.",
  introduction:
    "I transform complex data into intelligent solutions through Machine Learning, AI and data-driven technologies.",
  location: "Hyderabad, Telangana, India",
  availability: "Available for Data Science & AI Opportunities",
  email: "manikrathnam9@gmail.com",
  phone: "+91-8790403917",
  resumeUrl: "/resume.pdf",
  resumeFileName: "S_Manik_Rathnam_Resume.pdf",
  socialLinks: [
    { label: "GitHub", url: "https://github.com/manikrathnam9-web" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/srinivasan-manik-rathnam" },
    { label: "Email", url: "mailto:manikrathnam9@gmail.com" },
  ],
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Data Analytics",
    "Deep Learning",
    "Computer Vision",
    "Natural Language Processing",
  ],
  projects: [
    {
      id: "face-recognition-attendance",
      number: "01",
      name: "AI-Powered Face Recognition Attendance System",
      category: "Computer Vision",
      description:
        "Automated biometric attendance pipeline using InsightFace embeddings, real-time OpenCV video capture, and structured SQLite logging.",
      problem:
        "Manual attendance tracking in classrooms and organizations is time-consuming, error-prone, and vulnerable to proxy entries.",
      solution:
        "Built a real-time face detection and recognition pipeline powered by InsightFace and OpenCV that extracts facial embeddings, matches identities against registered profiles, and records timestamped attendance in SQLite.",
      features: [
        "Real-time face detection and embedding extraction via InsightFace",
        "Live webcam stream processing with OpenCV",
        "Automated SQLite attendance logging with duplicate-entry prevention",
        "Structured student/user enrollment and verification workflow",
      ],
      technologies: ["Python", "InsightFace", "OpenCV", "SQLite"],
      demoUrl: "",
      repositoryUrl: "",
      visualType: "face",
    },
    {
      id: "telecom-churn-prediction",
      number: "02",
      name: "Telecom Customer Churn Analytics",
      category: "Machine Learning & NLP",
      description:
        "An end-to-end machine learning application that predicts customer churn, identifies high-risk customers, and provides actionable business insights through an interactive dashboard.",
      problem:
        "Telecom operators lose recurring revenue to preventable subscriber churn and need leakage-free predictive scoring, explainable drivers, and revenue-at-risk segmentation.",
      solution:
        "Built a leakage-free Random Forest classification pipeline with stratified train/validation/test evaluation, SHAP feature attribution, SQLite analytics, and a hardened FastAPI + Docker web dashboard deployed on Render.",
      features: [
        "97.75% accuracy, 93.30% ROC-AUC, and 90.84% PR-AUC on held-out test data",
        "SHAP TreeExplainer & permutation importance for global and per-customer explanations",
        "Customer segmentation (At Risk, Dormant, Loyal) with $41,889.08 revenue-at-risk tracking",
        "Isolated bulk CSV scoring, single-customer prediction, and privacy-safe SQL analytics",
      ],
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Random Forest",
        "SHAP",
        "FastAPI",
        "SQL",
        "HTML",
        "CSS",
        "JavaScript",
        "Docker",
        "Render",
      ],
      demoUrl: "https://telecom-churn-analytics-zg5l.onrender.com",
      repositoryUrl: "https://github.com/manikrathnam9-web/telecom-customer-churn-analysis",
      visualType: "churn",
      highlight: "93.3% ROC-AUC · Live",
    },
    {
      id: "sky-image-classification",
      number: "03",
      name: "Sky Image Classification for Weather Monitoring",
      category: "Computer Vision",
      description:
        "Convolutional Neural Network that classifies sky and cloud categories with 95% accuracy on the test dataset for weather monitoring.",
      problem:
        "Cloud categories provide valuable signals for climate monitoring and weather prediction when identified consistently from visual observations.",
      solution:
        "Trained a CNN with TensorFlow and OpenCV, applying image preprocessing, normalization, augmentation, and feature extraction to classify multiple sky and cloud types.",
      features: [
        "Custom CNN architecture trained with TensorFlow",
        "OpenCV image preprocessing, normalization, and data augmentation",
        "Multi-class cloud and sky condition classification",
        "Achieved 95% classification accuracy on the test dataset",
      ],
      technologies: ["Python", "CNN", "TensorFlow", "OpenCV", "Image Processing"],
      demoUrl: "",
      repositoryUrl: "",
      visualType: "sky",
      highlight: "95% Test Accuracy",
    },
    {
      id: "f1-racing-analytics",
      number: "04",
      name: "F1 Racing Analytics Dashboard",
      category: "Data Analytics",
      description:
        "Interactive Tableau analytics dashboard uncovering Formula 1 driver performance, constructor trends, lap consistency, and race outcomes.",
      problem:
        "Raw motorsport timing and race result datasets are dense and difficult to compare across seasons, circuits, and constructors.",
      solution:
        "Designed an interactive Tableau dashboard that transforms multi-dimensional Formula 1 race telemetry and historical standings into clear, filterable visual stories.",
      features: [
        "Interactive driver and constructor performance comparisons",
        "Circuit-level pace, points progression, and podium trend views",
        "Dynamic filters for season, race, and team drill-downs",
        "Clean visual hierarchy built for rapid analytical insight",
      ],
      technologies: ["Tableau", "Data Visualization", "Analytics"],
      demoUrl: "",
      repositoryUrl: "",
      visualType: "f1",
    },
    {
      id: "chief-ai-agent",
      number: "05",
      name: "CHIEF AI – Intelligent Personal AI Agent",
      category: "AI & Agents",
      description:
        "Stateful personal AI agent orchestrated with LangGraph and FastAPI, paired with a responsive React interface for multi-step task execution.",
      problem:
        "Standard single-turn chatbots struggle to maintain context, route across tools, or execute structured multi-step personal workflows.",
      solution:
        "Architected a stateful agentic system using LangGraph for graph-based reasoning and tool routing, served via a FastAPI backend and connected to a modern React frontend.",
      features: [
        "Stateful multi-step agent orchestration using LangGraph",
        "Asynchronous Python API layer built with FastAPI",
        "Interactive React frontend for real-time agent interaction",
        "Modular node-and-edge workflow design for extensible capabilities",
      ],
      technologies: ["Python", "FastAPI", "LangGraph", "React"],
      demoUrl: "",
      repositoryUrl: "",
      visualType: "chief",
    },
    {
      id: "fake-news-detection",
      number: "06",
      name: "Fake News Detection",
      category: "Machine Learning & NLP",
      description:
        "Real-time NLP misinformation classifier reaching 92% classification accuracy, deployed with Flask for interactive prediction.",
      problem:
        "News text needs to be processed consistently to help distinguish likely misinformation from reliable reporting at scale.",
      solution:
        "Built a text preprocessing and TF-IDF pipeline with ensemble classification, improving performance about 15% over the Logistic Regression baseline, then deployed predictions with Flask.",
      features: [
        "Automated text cleaning, tokenization, and TF-IDF vectorization",
        "Ensemble classification achieving 92% accuracy (+15% over baseline)",
        "TensorFlow & Scikit-learn experimentation and evaluation",
        "Flask web service for real-time article classification",
      ],
      technologies: ["Python", "NLP", "TF-IDF", "TensorFlow", "Flask"],
      demoUrl: "",
      repositoryUrl: "",
      visualType: "fakenews",
      highlight: "92% Accuracy",
    },
    {
      id: "kprit-smart-classroom-attendance",
      number: "07",
      name: "KPRIT Smart Classroom Attendance Management System",
      category: "Computer Vision",
      description:
        "An intelligent, multi-classroom attendance automation platform using real-time facial recognition, multi-angle student enrollment, and authorized USB/IP/RTSP camera integration.",
      problem:
        "Manual classroom roll-call and single-device attendance tools do not scale cleanly across classrooms, lack cohort eligibility guards, and expose proxy or manual-entry errors.",
      solution:
        "Architected a CPU-only InsightFace buffalo_l multi-face recognition engine and universal USB/IP/RTSP/FFmpeg camera layer bound strictly to authorized classrooms, backed by a 19-table foreign-key SQLite schema, multi-angle enrollment, RBAC portals, and Docker/Nginx HTTPS deployment.",
      features: [
        "Real-time facial recognition using InsightFace",
        "Multi-angle student face enrollment",
        "Multi-face classroom detection",
        "Universal camera source integration",
        "Laptop, USB, IP and RTSP camera support",
        "Classroom-specific camera authorization",
        "Student database integration",
        "Session-based attendance automation",
        "Faculty review for uncertain matches",
        "Admin, Faculty and Student portals",
        "SQLite database with transaction-safe attendance",
        "Docker deployment and HTTPS",
        "Secure authentication and role-based access control",
      ],
      technologies: [
        "Python",
        "Streamlit",
        "InsightFace",
        "ONNX Runtime",
        "OpenCV",
        "SQLite",
        "Pandas",
        "NumPy",
        "Docker",
        "Nginx",
        "HTTPS",
      ],
      demoUrl: "",
      demoNote: "Locally runnable demonstration (Docker + Nginx HTTPS & native webcam mode)",
      repositoryUrl: "https://github.com/manikrathnam9-web/Face-Verification-Based-Attendance-Management-System",
      visualType: "kprit",
      highlight: "Multi-Classroom · RBAC",
    },
  ] satisfies Project[],
  skills: [
    {
      id: "programming",
      category: "Programming",
      icon: "code",
      description: "Core languages for data manipulation, querying, and algorithmic problem solving.",
      items: ["Python", "SQL", "MySQL"],
    },
    {
      id: "data-science",
      category: "Data Science",
      icon: "database",
      description: "End-to-end data wrangling, statistical analysis, and classical ML pipelines.",
      items: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
    },
    {
      id: "machine-learning",
      category: "Machine Learning",
      icon: "brain",
      description: "Supervised and unsupervised modeling from feature engineering to evaluation.",
      items: ["Classification", "Regression", "Clustering", "Model Evaluation"],
    },
    {
      id: "ai",
      category: "AI",
      icon: "sparkles",
      description: "Neural architectures, language understanding, and modern AI frameworks.",
      items: ["Deep Learning", "NLP", "CNN", "TensorFlow"],
    },
    {
      id: "computer-vision",
      category: "Computer Vision",
      icon: "eye",
      description: "Visual intelligence systems for detection, recognition, and image classification.",
      items: ["OpenCV", "Face Recognition", "Image Processing"],
    },
    {
      id: "tools",
      category: "Tools",
      icon: "wrench",
      description: "Version control, experimentation environments, and BI visualization platforms.",
      items: ["Git", "GitHub", "Jupyter Notebook", "Power BI", "Tableau"],
    },
  ] satisfies SkillCategory[],
  experience: [
    {
      role: "Machine Learning Intern",
      company: "Elevate Labs",
      period: "Mar 2026 — Jun 2026",
      type: "Internship",
      summary:
        "Developed two end-to-end machine learning solutions, working across data collection, preprocessing, feature engineering, model training, evaluation, testing, optimization, and deployment.",
      highlights: ["Python", "Predictive Modeling", "Feature Engineering", "Model Evaluation", "Deployment"],
    },
  ],
  education: [
    {
      institution: "Kommuri Pratap Reddy Institute of Technology",
      qualification: "B.Tech – Computer Science and Engineering (Data Science)",
      period: "2023 — 2027",
      detail: "CGPA: 7.5",
      current: true,
    },
    {
      institution: "New Chaitanya Junior College",
      qualification: "Intermediate (MPC)",
      period: "2020 — 2022",
      detail: "65%",
      current: false,
    },
    {
      institution: "Geetanjali High School",
      qualification: "SSC",
      period: "2020",
      detail: "GPA: 9.3",
      current: false,
    },
  ],
  certifications: [
    {
      title: "Machine Learning & Artificial Intelligence",
      issuer: "Udemy",
      year: "2026",
      focus: "Supervised/unsupervised learning, neural networks, and applied AI workflows.",
    },
    {
      title: "NumPy for Data Science",
      issuer: "Udemy",
      year: "2026",
      focus: "Vectorized numerical computing, array operations, and linear algebra foundations.",
    },
    {
      title: "AI Tools Workshop",
      issuer: "Be10X",
      year: "2026",
      focus: "Applied generative AI productivity and workflow automation.",
    },
  ],
  achievements: [
    {
      metric: "95%",
      label: "Sky & Cloud CNN Accuracy",
      detail: "Achieved 95% classification accuracy on the test dataset for multi-class sky image weather monitoring.",
    },
    {
      metric: "92%",
      label: "Fake News NLP Accuracy",
      detail: "Built an ensemble TF-IDF NLP classifier improving performance ~15% over the Logistic Regression baseline.",
    },
    {
      metric: "7.5",
      label: "B.Tech CSE (Data Science) CGPA",
      detail: "Pursuing B.Tech in Computer Science & Engineering (Data Science) at Kommuri Pratap Reddy Institute of Technology (2023–2027).",
    },
    {
      metric: "9.3",
      label: "SSC Academic GPA",
      detail: "Graduated from Geetanjali High School in 2020 with a 9.3 GPA.",
    },
  ],
  contactNote:
    "Interested in Data Science, Machine Learning, NLP, or Computer Vision? Let’s connect to discuss internships, projects, or engineering opportunities.",
  resumeSummary:
    "Final-year B.Tech Computer Science Engineering (Data Science) student with hands-on experience in Python, SQL, Machine Learning, NLP, Computer Vision, and AI agents.",
};

export type PortfolioData = typeof portfolio;
