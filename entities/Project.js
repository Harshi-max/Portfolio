export class Project {
  constructor(data) {
    this.id = data.id || null;
    this.title = data.title || "";
    this.description = data.description || "";
    this.categories = data.categories || [];
    this.technologies = data.technologies || [];
    this.highlights = data.highlights || [];
    this.image = data.image || "";
    this.github = data.github || "";
    this.live = data.live || "";
    this.featured = data.featured || false;
    this.year = data.year || new Date().getFullYear();
    this.created_date = data.created_date || new Date().toISOString();
  }

  static async list(orderBy = "-created_date", category = null) {
    const projects = [
      // AI / LLM PROJECTS
      {
        id: "1",
        title: "AI Candidate Ranking System",
        description: "Built a scalable AI hiring system that ranks 100K+ candidates using hybrid retrieval and multi-signal scoring under CPU-only constraints.",
        overview: "Recruiters sifting through 100,000+ resumes by hand simply can't scale, so I designed a hiring pipeline that combines classic information retrieval with modern embeddings to surface the strongest candidates fast. BM25 handles fast keyword matching while BGE-M3 embeddings and FAISS capture semantic similarity, and the two signals are merged in a hybrid retrieval layer before an LLM reranks the shortlist and explains its reasoning. The whole system was built to run entirely on CPU, includes honeypot detection to catch gamed resumes, and returns ranked, explainable results in under 10 seconds — all packaged in a Docker container for easy deployment.",
        categories: ["AI / LLMs"],
        technologies: ["Python", "BM25", "FAISS", "BGE-M3", "LLM", "Docker"],
        highlights: [
          "100K+ candidate ranking",
          "BM25 + BGE-M3 + FAISS hybrid retrieval",
          "Honeypot detection",
          "Multi-signal feature scoring",
          "LLM-based reranking",
          "Explainable candidate reasoning",
          "<10s inference",
          "Offline execution",
          "Dockerized deployment"
        ],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
        github: "",
        live: "",
        featured: true,
        year: 2025,
        created_date: "2025-06-01T00:00:00Z"
      },
      {
        id: "2",
        title: "Pharmacy Operations AI Assistant",
        description: "Built a multimodal Grok-powered multi-agent assistant for pharmacy operations, compliance, and emergency workflows.",
        overview: "Pharmacies juggle compliance rules, prescription verification, and time-sensitive emergencies all at once, so I built a multi-agent assistant powered by Grok LLM to lighten that load. It understands plain text queries, can read and interpret prescription images, and supports a full speech pipeline for hands-free use, while separate agents handle regulatory compliance checks and emergency escalation. When something urgent comes up, it automatically fires off Twilio SMS/WhatsApp alerts and uses geolocation to route help. In testing, it cut regulatory query resolution time by 45% and sped up emergency response by 60%.",
        categories: ["AI / LLMs", "Full Stack"],
        technologies: ["Python", "Streamlit", "Grok LLM", "Twilio", "OpenStreetMap"],
        highlights: [
          "Text interaction",
          "Prescription image analysis",
          "Speech pipeline",
          "AI compliance workflows",
          "Twilio SMS/WhatsApp alerts",
          "Geolocation services",
          "45% improved regulatory query resolution",
          "60% improved emergency response"
        ],
        image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=600&fit=crop",
        github: "",
        live: "",
        featured: true,
        year: 2025,
        created_date: "2025-05-15T00:00:00Z"
      },
      {
        id: "3",
        title: "AutoPatch PR Agent",
        description: "Developed an LLM-powered coding agent that detects lint issues, generates contextual fixes, and automates pull-request creation.",
        overview: "Manually cleaning up lint errors across a large codebase eats up developer time that could go toward real feature work. AutoPatch scans a repository, understands the surrounding code context, and uses an LLM to generate fixes that actually fit the existing style — not just generic patches. It keeps memory of past fixes through MCP so it gets smarter across a codebase, then opens pull requests automatically via the GitHub REST API. In practice this reduced manual code cleanup by 60% and sped up overall repository maintenance by 40%.",
        categories: ["AI / LLMs", "Backend"],
        technologies: ["Python", "LLM", "MCP", "GitHub API"],
        highlights: [
          "Automated lint detection",
          "Context-aware fixes",
          "Automated GitHub PR creation",
          "GitHub REST API",
          "MCP-based memory",
          "60% reduced manual code cleanup",
          "40% accelerated repository maintenance"
        ],
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop",
        github: "",
        live: "",
        featured: true,
        year: 2025,
        created_date: "2025-05-01T00:00:00Z"
      },
      {
        id: "4",
        title: "AI Course Generator",
        description: "Built an AI-powered personalized learning platform that generates structured learning paths from beginner to advanced levels.",
        overview: "Generic course platforms rarely adapt to what an individual learner already knows or wants to reach. This platform takes a topic and skill level, then uses AI to generate a structured, beginner-to-advanced learning path, pulling in relevant YouTube videos and resources automatically through the YouTube API. Built with Next.js, TypeScript, and Supabase for persistence, it tracks a learner's progress through each module with a clean, responsive interface made of modular, reusable components.",
        categories: ["AI / LLMs", "Full Stack", "Frontend"],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
        highlights: [
          "AI-generated learning paths",
          "YouTube API integration",
          "Context-aware learning resources",
          "Progress tracking",
          "Modular components",
          "Responsive UI"
        ],
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop",
        github: "https://github.com/Harshi-max/AI-course_generator",
        live: "https://ai-course-generator-xi.vercel.app/",
        featured: false,
        year: 2025,
        created_date: "2025-02-01T00:00:00Z"
      },

      // MACHINE LEARNING PROJECTS
      {
        id: "5",
        title: "E-Tongue for Dravya Identification",
        description: "Developed a production-ready ML system to classify Ayurvedic herbs using simulated electronic-tongue sensor data.",
        overview: "Identifying Ayurvedic herbs (Dravyas) traditionally relies on expert sensory judgment, which is hard to scale or standardize. This project simulates an electronic-tongue sensor array and generates a synthetic dataset of 1,500+ samples across 7 herb classes, then extracts meaningful features from the raw sensor signals. Three model families — Random Forest, SVM, and a CNN — were trained and compared for classification accuracy, with the best-performing pipeline exposed through a FastAPI backend and an interactive frontend that returns real-time predictions.",
        categories: ["ML", "Backend", "Full Stack"],
        technologies: ["Python", "FastAPI", "Random Forest", "SVM", "CNN", "HTML", "CSS", "JavaScript"],
        highlights: [
          "7 herb classes",
          "1500+ samples",
          "Synthetic dataset generation",
          "Feature extraction",
          "Random Forest classification",
          "SVM models",
          "CNN deep learning",
          "FastAPI backend",
          "Interactive frontend",
          "Real-time predictions"
        ],
        image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&h=600&fit=crop",
        github: "https://github.com/Harshi-max/E_Tongue",
        live: "https://drive.google.com/file/d/1uWy9tYZserlNoXZ8_M7MkuvBeoHTcjoS/view?usp=sharing",
        featured: false,
        year: 2025,
        created_date: "2025-04-01T00:00:00Z"
      },
      {
        id: "6",
        title: "Population Synthesis using HMMs",
        description: "Designed a privacy-first framework using Hidden Markov Models to generate realistic synthetic populations for demographic and urban-planning research.",
        overview: "Urban planners and demographers often need realistic population data for research, but sharing real individual-level records raises serious privacy concerns. This framework uses Hidden Markov Models to learn the statistical patterns in real demographic datasets and generate entirely synthetic populations that preserve those patterns without exposing real people's data. Quality was validated using Wasserstein distance and classifier-based metrics, alongside a dedicated privacy-risk evaluation, with results explorable through an interactive Streamlit dashboard.",
        categories: ["ML"],
        technologies: ["Python", "hmmlearn", "NumPy", "Pandas", "Scikit-learn", "Streamlit"],
        highlights: [
          "Hidden Markov Models",
          "Synthetic population generation",
          "Demographic datasets",
          "Probabilistic simulations",
          "Wasserstein distance validation",
          "Classifier-based metrics",
          "Privacy-risk evaluation",
          "Interactive Streamlit dashboard"
        ],
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        github: "https://github.com/Harshi-max/Population_Synthesis_HMMS",
        live: "https://populationsynthesishmms-cp5nkbqhxxjurfnriu3fpz.streamlit.app/",
        featured: false,
        year: 2025,
        created_date: "2025-01-15T00:00:00Z"
      },

      // BACKEND PROJECTS
      {
        id: "7",
        title: "MongoDB → MySQL Migration Tool",
        description: "Built a production-grade migration platform for migrating MongoDB collections to MySQL with automatic schema inference and zero-data-loss design.",
        overview: "Migrating from a schema-less database like MongoDB to a relational database like MySQL is usually a risky, manual process prone to data loss. This tool automates it end-to-end: it inspects MongoDB collections, automatically infers an appropriate relational schema, detects foreign-key relationships, and generates ER diagrams before touching any data. Inserts are batched 500 rows at a time, cutting MySQL round trips by nearly 500×, while a real-time SSE progress stream, checkpoint-based resume, and transaction-safe rollback make the migration safe to run — plus a dry-run mode and post-migration analysis for verification.",
        categories: ["Backend", "Full Stack"],
        technologies: ["Node.js", "Express.js", "React", "TypeScript", "Playwright"],
        highlights: [
          "Automatic schema inference",
          "500-row batch inserts",
          "Nearly 500× fewer MySQL round trips",
          "Real-time SSE progress streaming",
          "Checkpoint-based resume",
          "Transaction-safe rollback",
          "ER diagram generation",
          "Foreign-key detection",
          "Dry-run validation",
          "Post-migration analysis"
        ],
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
        github: "",
        live: "",
        featured: true,
        year: 2025,
        created_date: "2025-04-15T00:00:00Z"
      },
      {
        id: "8",
        title: "Anti-Cheating Online Examination Platform",
        description: "Built a scalable online examination platform supporting 500+ concurrent users with secure authentication and real-time communication.",
        overview: "Online exams need to feel fair and secure even under heavy concurrent load. This platform was built to handle 500+ simultaneous test-takers, secured with JWT authentication and role-based access control so students, proctors, and admins each see only what they should. WebSockets power real-time updates during live exams, while targeted query optimization and database indexing reduced backend latency by 35% — all while keeping the experience consistent across devices.",
        categories: ["AI / LLMs", "Backend", "Full Stack"],
        technologies: ["Node.js", "Express.js", "MongoDB", "JWT", "WebSockets"],
        highlights: [
          "500+ concurrent users",
          "JWT authentication",
          "Role-based access control",
          "WebSockets for real-time updates",
          "Query optimization",
          "Database indexing",
          "35% reduced backend latency",
          "Cross-device support"
        ],
        image: "https://images.unsplash.com/photo-1516534775068-bb57e5f4ae8d?w=800&h=600&fit=crop",
        github: "",
        live: "",
        featured: true,
        year: 2024,
        created_date: "2024-12-01T00:00:00Z"
      },

      // FULL STACK PROJECTS
      {
        id: "9",
        title: "AssetFlow — Enterprise Asset & Resource Management System",
        description: "Built an enterprise-grade asset and resource management platform with 12+ interconnected modules.",
        overview: "Large organizations need one place to track equipment, bookings, maintenance, and audits instead of scattered spreadsheets. AssetFlow brings 12+ interconnected modules together — asset lifecycle tracking, resource booking, maintenance scheduling, audits and reporting — into unified role-based dashboards. It's built on Next.js and Prisma with 35+ reusable React components, and includes advanced search, filtering, pagination, file uploads, and analytics so teams can actually act on the data instead of just storing it.",
        categories: ["Full Stack", "Frontend"],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn UI", "Prisma ORM", "SQLite"],
        highlights: [
          "Asset lifecycle management",
          "Resource booking",
          "Maintenance tracking",
          "Audits & reporting",
          "Unified dashboards",
          "35+ reusable React components",
          "Advanced search, filtering, pagination",
          "Role-based navigation",
          "File uploads",
          "Analytics"
        ],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop",
        github: "",
        live: "",
        featured: true,
        year: 2025,
        created_date: "2025-03-20T00:00:00Z"
      },
      {
        id: "10",
        title: "Restaurant Management System",
        description: "Developed a production-ready restaurant management dashboard with 10+ operational modules.",
        overview: "Running a restaurant means juggling live orders, kitchen timing, menu changes, and money — often on paper or disconnected tools. This dashboard unifies 10+ operational modules including live billing, menu management, kitchen monitoring, and analytics, with an AI assistant to help staff on the fly. Pricing calculations are server-authoritative to prevent tampering, with support for split billing and dual pricing, achieving 100% billing accuracy across 30+ reusable UI components built with Next.js, TypeScript, and Shadcn UI.",
        categories: ["Full Stack", "Frontend"],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Shadcn UI"],
        highlights: [
          "Live billing",
          "Menu management",
          "Kitchen monitoring",
          "Analytics dashboard",
          "AI assistant",
          "Role-based workflows",
          "Server-authoritative pricing",
          "Split billing",
          "Dual pricing",
          "Real-time financial calculations",
          "100% billing accuracy",
          "30+ reusable UI components"
        ],
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
        github: "",
        live: "",
        featured: false,
        year: 2025,
        created_date: "2025-03-01T00:00:00Z"
      },

      // FRONTEND PROJECTS
      {
        id: "11",
        title: "Self-Service Identity Lifecycle Automation Portal",
        description: "Built a responsive IAM workflow platform enabling Joiner–Mover–Leaver lifecycle visualization and status tracking.",
        overview: "Identity and access management workflows — onboarding a new hire, changing someone's role, or offboarding them — are usually opaque to the employees waiting on them. This self-service portal visualizes the entire Joiner–Mover–Leaver (JML) lifecycle so users can track their own request status in real time, backed by a chatbot for guided assistance. Performance was a priority throughout: lazy loading and memoization keep the responsive Next.js and TypeScript interface fast even as workflows scale.",
        categories: ["Frontend", "Full Stack"],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        highlights: [
          "JML workflow visualization",
          "Reusable UI components",
          "Lazy loading",
          "Memoization optimization",
          "Real-time status tracking",
          "Chatbot-assisted workflows",
          "Responsive design",
          "Performance optimization"
        ],
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
        github: "",
        live: "",
        featured: false,
        year: 2025,
        created_date: "2025-02-15T00:00:00Z"
      },

      // EXISTING PROJECTS
      {
        id: "12",
        title: "AI Interview Prep Platform",
        description: "Engineered a scalable AI interview platform supporting 50+ concurrent users with real-time voice agents, transcripts, and AI feedback.",
        overview: "Practicing for interviews alone rarely feels like the real thing. This platform runs live, voice-based mock interviews using Vapi AI and Google Gemini, supporting 50+ concurrent users at once. Every session is transcribed and followed by a comprehensive AI-generated feedback report, with full interview history saved and exportable as PDF. Users testing the platform reported a 70% improvement in interview confidence after using it.",
        categories: ["AI / LLMs", "Frontend"],
        technologies: ["Next.js", "Firebase", "Vapi AI", "Google Gemini", "TailwindCSS", "TypeScript"],
        highlights: [
          "Real-time voice interviews",
          "Comprehensive feedback reports",
          "Interview history tracking",
          "PDF export functionality",
          "50+ concurrent users",
          "70% improved interview confidence"
        ],
        image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&h=600&fit=crop",
        github: "https://github.com/Harshi-max/AI-Interviewer",
        live: "https://drive.google.com/file/d/1stfj_JSbJNpSoYS3-ghYTUCXU-mlqvZ9/view?usp=drive_link",
        featured: false,
        year: 2025,
        created_date: "2025-03-01T00:00:00Z"
      }
    ];

    // Filter by category if specified
    let filtered = projects;
    if (category && category !== "All") {
      filtered = projects.filter(p => p.categories.includes(category));
    }

    return filtered.sort((a, b) => {
      if (orderBy.startsWith("-")) {
        const field = orderBy.substring(1);
        return new Date(b[field]) - new Date(a[field]);
      }
      return new Date(a[orderBy]) - new Date(b[orderBy]);
    });
  }

  static async getFeatured() {
    const all = await this.list();
    return all.filter(p => p.featured);
  }

  static getCategories() {
    return ["All", "AI / LLMs", "ML", "Frontend", "Backend", "Full Stack"];
  }
}

