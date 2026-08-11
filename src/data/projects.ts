export interface Project {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  industry: string;
  description: string;
  deliveredFunctionality: string[];
  technologies: string[];
  image: string;
  accent: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "ordershield",
    name: "OrderShield",
    tagline: "Order Management System",
    category: "Business Software",
    industry: "E-Commerce / Retail",
    description:
      "A full-stack order management platform engineered to handle high-volume retail and e-commerce operations. OrderShield centralizes order lifecycle management, inventory sync, fulfillment tracking, and multi-channel coordination into a single coherent system.",
    deliveredFunctionality: [
      "Real-time order pipeline with status tracking",
      "Multi-channel order aggregation",
      "Automated fulfillment routing",
      "Inventory synchronization across warehouses",
      "Role-based access control for operations teams",
      "Reporting and analytics dashboard",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "React", "WebSockets", "Redis"],
    image: "/projects/ordershield.png",
    accent: "#2E4AF9",
    featured: true,
  },
  {
    id: 2,
    slug: "qttenzy",
    name: "Qttenzy",
    tagline: "Smart QR Attendance Platform",
    category: "Education / Corporate",
    industry: "Education / Enterprise",
    description:
      "A QR-code driven attendance system that eliminates paper-based and manual check-in processes. Qttenzy generates dynamic session QR codes, validates attendance in real-time, and provides institutions with structured attendance data, analytics, and export capabilities.",
    deliveredFunctionality: [
      "Dynamic per-session QR code generation",
      "Real-time attendance validation",
      "Student and staff management",
      "Attendance analytics and export",
      "Multi-institution support",
      "Mobile-optimized scanning interface",
    ],
    technologies: ["Laravel", "Vue.js", "MySQL", "Pusher", "QR Libraries"],
    image: "/projects/qttenzy.png",
    accent: "#2E4AF9",
    featured: true,
  },
  {
    id: 3,
    slug: "commercecore",
    name: "CommerceCore",
    tagline: "Commerce Infrastructure Platform",
    category: "Commerce",
    industry: "E-Commerce",
    description:
      "A modular e-commerce infrastructure system designed to support complex retail operations. CommerceCore handles product cataloging, inventory management, cart mechanics, payment integration, and operational reporting from a unified platform built for scale.",
    deliveredFunctionality: [
      "Flexible product catalog and variant system",
      "Cart and checkout engine",
      "Payment gateway integrations",
      "Inventory and stock management",
      "Order tracking and notifications",
      "Merchant operations dashboard",
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Redis", "Docker"],
    image: "/projects/commercecore.png",
    accent: "#2E4AF9",
    featured: true,
  },
  {
    id: 4,
    slug: "leadlayer",
    name: "LeadLayer",
    tagline: "CRM & Lead Management Platform",
    category: "Business Software",
    industry: "Corporate / Sales",
    description:
      "A purpose-built CRM system designed around the actual workflows of sales and business development teams. LeadLayer tracks the full journey from lead capture to deal close, with pipeline visualization, activity logging, team collaboration, and actionable reporting.",
    deliveredFunctionality: [
      "Visual kanban pipeline with drag-and-drop",
      "Lead scoring and qualification",
      "Activity and communication timeline",
      "Team assignment and permissions",
      "Deal value tracking and forecasting",
      "Automated follow-up reminders",
    ],
    technologies: ["Laravel", "React", "MySQL", "Tailwind CSS", "Pusher"],
    image: "/projects/leadlayer.png",
    accent: "#2E4AF9",
    featured: true,
  },
  {
    id: 5,
    slug: "shap-career-predictor",
    name: "SHAP Career Predictor",
    tagline: "Explainable ML Career Prediction",
    category: "AI & Intelligent Systems",
    industry: "AI Automation / Education",
    description:
      "An interpretable machine learning system that predicts career outcomes using SHAP (SHapley Additive exPlanations) to make predictions transparent and actionable. The system processes candidate profiles and provides both a career trajectory prediction and a clear explanation of which factors drive that prediction.",
    deliveredFunctionality: [
      "Multi-factor career outcome prediction",
      "SHAP-based feature importance visualization",
      "Interactive candidate profile inputs",
      "Comparative career path analysis",
      "Model explainability for each prediction",
      "Data pipeline and retraining workflow",
    ],
    technologies: ["Python", "XGBoost", "Random Forest", "SHAP", "FastAPI", "React"],
    image: "/projects/shap-career.png",
    accent: "#2E4AF9",
    featured: true,
  },
  {
    id: 6,
    slug: "clinic-queue",
    name: "Clinic Queue Management",
    tagline: "Healthcare Queue & Serial System",
    category: "Healthcare Technology",
    industry: "Healthcare",
    description:
      "A clinical queue management platform that structures patient flow across departments. The system manages token generation, doctor assignment, real-time queue display, and operational statistics — reducing wait times and improving the patient experience within clinical environments.",
    deliveredFunctionality: [
      "Automated token generation and queue management",
      "Department and doctor assignment system",
      "Real-time queue display board (TV/kiosk output)",
      "Patient recall and prioritization",
      "Daily statistics and session reporting",
      "Multi-department parallel queue management",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "Laravel Reverb", "WebSockets", "Tailwind"],
    image: "/projects/clinic-queue.png",
    accent: "#2E4AF9",
    featured: true,
  },
  {
    id: 7,
    slug: "sherazi-gps",
    name: "Sherazi GPS Tracker",
    tagline: "Fleet & GPS Tracking Ecosystem",
    category: "Fleet Management",
    industry: "Fleet Management / Logistics",
    description:
      "A real-time fleet and GPS tracking ecosystem designed for logistics operations. The platform ingests live GPS data from hardware trackers, displays vehicle positions on an interactive map, tracks route history, and gives fleet managers operational visibility across their entire vehicle network.",
    deliveredFunctionality: [
      "Real-time vehicle position tracking",
      "Live map visualization with route overlays",
      "Fleet status dashboard (Moving / Idle / Stopped)",
      "Historical route playback",
      "Geofencing and zone alerts",
      "Driver and vehicle management",
    ],
    technologies: ["Laravel", "Node.js", "MySQL", "WebSockets", "Leaflet.js", "GPS APIs"],
    image: "/projects/sherazi-gps.png",
    accent: "#2E4AF9",
    featured: false,
  },
  {
    id: 8,
    slug: "educore",
    name: "EduCore",
    tagline: "Learning Management Platform",
    category: "Education Platform",
    industry: "Education",
    description:
      "A structured learning management system built for educational institutions and online learning programs. EduCore organizes course content, tracks student progress, manages assessments, and gives instructors and administrators actionable academic insights.",
    deliveredFunctionality: [
      "Course and curriculum management",
      "Student progress tracking and reporting",
      "Assessment and grading system",
      "Live class scheduling integration",
      "Student and instructor portals",
      "Academic performance analytics",
    ],
    technologies: ["Laravel", "Vue.js", "MySQL", "Redis", "S3 Storage"],
    image: "/projects/educore.png",
    accent: "#2E4AF9",
    featured: false,
  },
  {
    id: 9,
    slug: "cybervault",
    name: "CyberVault",
    tagline: "Security Operations Platform",
    category: "Cybersecurity",
    industry: "Security / Corporate",
    description:
      "A security monitoring and operations platform designed to give security teams consolidated visibility over their threat landscape. CyberVault aggregates security events, surfaces vulnerabilities, tracks system health, and provides the operational context needed for effective incident response.",
    deliveredFunctionality: [
      "Real-time threat event monitoring",
      "Vulnerability inventory and severity classification",
      "Security score calculation and trending",
      "Attack origin visualization",
      "Incident log and audit trail",
      "Alert and notification system",
    ],
    technologies: ["Python", "FastAPI", "PostgreSQL", "React", "Docker", "Linux"],
    image: "/projects/cybervault.png",
    accent: "#2E4AF9",
    featured: false,
  },
  {
    id: 10,
    slug: "stockmate",
    name: "StockMate",
    tagline: "ERP & Inventory Management",
    category: "Business Systems",
    industry: "Corporate / Manufacturing",
    description:
      "An enterprise inventory and operations management system that gives businesses precise control over stock levels, procurement, and supply chain operations. StockMate connects purchasing, warehousing, and sales into a coherent operational layer.",
    deliveredFunctionality: [
      "Multi-warehouse inventory tracking",
      "Purchase order management",
      "Low-stock alert and reorder automation",
      "Supplier management",
      "Sales and dispatch integration",
      "Operational reporting and audit trail",
    ],
    technologies: ["Laravel", "PHP", "MySQL", "React", "Tailwind CSS", "Docker"],
    image: "/projects/stockmate.png",
    accent: "#2E4AF9",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
