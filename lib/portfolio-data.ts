export const profile = {
  name: "Zakaria Goumri",
  handle: "zaki-goumri",
  role: "Backend Developer",
  email: "zakariagoumri213@gmail.com",
  phone: "+213 560 620 999",
  location: "Boumerdes, Algeria",
  github: "https://github.com/Zaki-goumri",
  linkedin: "https://www.linkedin.com/in/zakaria-goumri-76ab222a6/",
  devto: "https://dev.to/zakigoumri",
  cv: "/cv/Zakaria_Goumri_CV.pdf",
}

export const ninjaRank = {
  current: "Chūnin",
  level: "Mid-level Backend",
}

export const chapters = [
  { id: "origin", kanji: "壱", label: "Origin" },
  { id: "jutsu", kanji: "弐", label: "Jutsu" },
  { id: "missions", kanji: "参", label: "Missions" },
  { id: "techniques", kanji: "肆", label: "Techniques" },
  { id: "battles", kanji: "伍", label: "Battles" },
  { id: "scrolls", kanji: "陸", label: "Scrolls" },
  { id: "academy", kanji: "漆", label: "Academy" },
  { id: "crow", kanji: "捌", label: "Send a crow" },
]

export const jutsu = [
  {
    title: "Backend",
    tagline: "APIs that hold under pressure.",
    skills: ["NestJS", "FastAPI", "REST API", "Microservices", "Background Queues", "Redis", "Kafka", "GraphQL", "gRPC", "WebSockets / SSE"],
  },
  {
    title: "Databases",
    tagline: "Where the data stays put.",
    skills: ["PostgreSQL", "MySQL", "Redis", "Elasticsearch", "Neo4j"],
  },
  {
    title: "DevOps & Tools",
    tagline: "Ship it, scale it, watch it.",
    skills: ["Docker", "Kubernetes", "CI/CD", "DigitalOcean", "Nginx", "Linux", "Grafana"],
  },
  {
    title: "Languages",
    tagline: "The hand signs I know best.",
    skills: ["TypeScript", "JavaScript", "Python", "Golang", "SQL"],
  },
  {
    title: "Security",
    tagline: "No one gets in uninvited.",
    skills: ["JWT", "OAuth 2.0 / PKCE", "RBAC", "API Security", "Encryption", "Hashing"],
  },
  {
    title: "Testing",
    tagline: "Every illusion gets broken first.",
    skills: ["Jest", "Unit / Integration Testing", "Testcontainers", "k6 Load Testing"],
  },
]

export const principles = ["SOLID Principles", "OOP", "Database Design", "System Design", "Design Patterns"]

export const supporting = {
  frontend: ["React.js", "Next.js", "Tailwind CSS"],
  ai: ["LLMs", "AI Agents", "RAG", "LangChain", "Embeddings", "Vector Databases"],
}

export const missions = [
  {
    rank: "S",
    title: "Backend Developer (DevOps & AI)",
    company: "Tyrhal (ترحال)",
    type: "Remote",
    period: "Dec 2025 – Present",
    achievements: [
      "Built and maintain the NestJS backend of a travel platform: 50+ endpoints for packages, agencies, bookings, and users",
      "Designed the data layer with Prisma and PostgreSQL, with optimized queries for filtering and search",
      "Used Redis pub/sub to stream real-time events to clients (CRM updates, PDF export progress)",
      "Built background workers for bookings, notifications, emails, PDF export, and translation, plus cron schedulers",
      "Implemented approval workflows and content moderation for agencies and travel packages",
      "Owned the DevOps side on DigitalOcean: Docker images and CI/CD pipelines to the DO registry for dev, staging, and prod",
      "Wrote Kubernetes manifests for the API, PostgreSQL, Valkey, and MinIO",
      "Wrote unit and integration tests with Jest and Testcontainers, ran k6 load tests and Trivy/Gitleaks security scans",
      "Designed AI-driven dynamic pricing and an LLM-powered Package Agent, served by FastAPI microservices",
    ],
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Redis", "Docker", "Kubernetes", "CI/CD", "DigitalOcean", "Jest", "k6", "FastAPI"],
  },
  {
    rank: "A",
    title: "Backend Developer",
    company: "Ammerli",
    type: "Freelance · Remote",
    period: "Sep 2025 – Present",
    achievements: [
      "Engineered the full backend of a delivery and service mobile application",
      "Built a scalable architecture with NestJS, TypeORM, and PostgreSQL",
      "Integrated Chargili payments, OTP SMS, and FCM push notifications",
      "Set up the infrastructure with Docker, MinIO storage, and automated backups",
      "Improved performance with Redis caching and validated it with k6 load testing",
    ],
    technologies: ["NestJS", "TypeORM", "PostgreSQL", "Redis", "Docker", "MinIO", "Grafana", "k6", "FCM"],
  },
  {
    rank: "B",
    title: "IT Intern – Cloud & Infrastructure",
    company: "Ooredoo Algeria",
    type: "Ouled Fayet, Algiers",
    period: "Sep 2026",
    achievements: [
      "Discovery internship in the IT department, working alongside the Cloud, Linux, Database, DevOps, Datawarehouse, and AI & BI teams",
      "Cloud team: data center operations, VMware vSphere virtualization, SAN zoning, VDI, and network setup for client services",
      "Database team: Oracle, PostgreSQL, and MongoDB administration, backups, access control, and monitoring",
      "DevOps team: Docker containerization, Kubernetes orchestration, Azure DevOps CI/CD, and Grafana monitoring",
      "AI & BI team: self-hosted Qwen model on a 6-GPU cluster, LiteLLM gateway, Langfuse observability, and a GPU-as-a-Service project",
      "Wrote an internship report on the IT architecture and how the teams work together",
    ],
    technologies: ["VMware vSphere", "SAN", "Kubernetes", "Docker", "Oracle", "PostgreSQL", "Grafana", "LiteLLM"],
  },
  {
    rank: "A",
    title: "Backend Developer",
    company: "Portals",
    type: "Remote",
    period: "Feb 2025 – May 2025",
    achievements: [
      "Designed a scalable backend architecture with NestJS, PostgreSQL, and Prisma",
      "Implemented real-time notifications with Server-Sent Events (SSE)",
      "Designed database schemas built for concurrent traffic",
      "Delivered analytics APIs powering dashboards and reporting",
    ],
    technologies: ["NestJS", "PostgreSQL", "Prisma", "SSE", "Docker", "CI/CD"],
  },
]

export const techniques = [
  {
    title: "zaki-chan",
    subtitle: "GPT Language Model From Scratch",
    kind: "Personal Project",
    year: "2026",
    description: "Tiny GPT-style transformer written from scratch in NumPy, with no deep learning framework, to understand how language models work from the inside.",
    highlights: [
      "Embeddings, causal multi-head attention, layer norm, and feed-forward blocks written by hand",
      "Hand-written backpropagation for every layer, verified against numeric gradients",
      "NumPy/CuPy backend so the same code trains on CPU or an NVIDIA GPU (Colab T4)",
      "Character-level models trained on Shakespeare (loss 4.4 → 1.56) and Moroccan Darija",
    ],
    technologies: ["Python", "NumPy", "CuPy", "Transformers", "Backpropagation"],
    github: "https://github.com/Zaki-goumri/zaki-chan",
  },
  {
    title: "Vexo",
    subtitle: "S3-Compatible Object Store",
    kind: "Personal Project",
    year: "2026",
    description: "Single-node object storage server written in Go that speaks the real S3 HTTP API, so standard tools like aws-cli and boto3 work with it.",
    highlights: [
      "S3 HTTP API for buckets and objects with AWS SigV4 authentication",
      "IAM-style JSON policy engine with users, groups, and access keys",
      "Lifecycle rules moving objects across hot, infrequent, and cold (gzip) tiers",
      "Vue 3 web console, custom binary TCP protocol, and Docker Compose setup",
    ],
    technologies: ["Go", "bbolt", "AWS SigV4", "IAM Policies", "Vue 3", "Docker"],
    github: "https://github.com/Zaki-goumri/vexo",
  },
  {
    title: "NemoBase",
    subtitle: "Database Engine From Scratch",
    kind: "Personal Project",
    year: "2026",
    description: "Relational database built from scratch in Go to understand how storage engines work from the inside.",
    highlights: [
      "Copy-on-write B+tree storage engine",
      "Page-based node layout and crash-safe atomic writes",
      "Roadmap: key-value store, secondary indexes, transactions, query language",
    ],
    technologies: ["Go", "B+tree", "Storage Engines"],
    github: "https://github.com/Zaki-goumri/nemobase",
  },
  {
    title: "Stamp",
    subtitle: "OAuth 2.0 Authorization Server for NestJS",
    kind: "Open Source Library",
    year: "2026",
    description: "Reusable NestJS module that turns any application into an OAuth 2.0 authorization server.",
    highlights: [
      "Authorization Code flow with PKCE",
      "Ready-made authorize and token endpoints",
      "Pluggable client store so apps can use any database",
    ],
    technologies: ["NestJS", "TypeScript", "OAuth 2.0", "PKCE"],
    github: "https://github.com/Zaki-goumri/Stamp",
  },
  {
    title: "NestJS Chargili",
    subtitle: "Payment Backend",
    kind: "Personal Project",
    year: "2024",
    description: "Backend service for Chargili, a payment and charging system built with scalability in mind.",
    highlights: [
      "Built with NestJS for modular architecture",
      "Implemented secure payment processing flows",
      "RESTful API design with comprehensive validation",
    ],
    technologies: ["NestJS", "TypeScript", "REST API"],
    github: "https://github.com/Zaki-goumri/nestjs-chargili",
  },
]

export const battles = [
  {
    title: "Qurbani Management Platform",
    event: "JunctionX Algiers",
    date: "Apr 2025",
    result: "1st place",
    description: "Platform for AI-based sacrifice video validation and transparent donation tracking.",
    achievements: [
      "Trained AI model to detect sheep presence and donor name in sacrifice videos",
      "Automated blood blur processing before upload to Cloudinary",
      "Kafka-based microservices for video processing and notifications",
      "Offline-first mobile app for donation tracking in low-connectivity areas",
    ],
    technologies: ["FastAPI", "Python", "React Native", "Kafka", "PostgreSQL", "AI/ML"],
  },
  {
    title: "Assurini",
    event: "FutureCaravans Hackathon",
    date: "Sep 2025",
    result: "MVP in 48h",
    description: "A tech-boosted insurance platform transforming the car accident experience.",
    achievements: [
      "Streamlined claims by connecting multiple insurance companies",
      "AI agent for accident scene reconstruction and damage estimation",
      "Mobile app with a modern UI",
    ],
    technologies: ["NestJS", "PostgreSQL", "GraphQL", "Kafka", "Redis", "Docker"],
  },
  {
    title: "IntelliPower",
    event: "AI Security System",
    date: "Apr 2025",
    result: "IoT + AI",
    description: "IoT architecture integrating AI-based facial recognition.",
    achievements: ["Rendered sensor layouts in 3D visualizations", "Implemented MQTT communication protocols"],
    technologies: ["MQTT", "IoT", "Face Recognition"],
  },
  {
    title: "Boumerdes Smart City",
    event: "BSC Hackathon",
    date: "Nov 2024",
    result: "Admin + API",
    description: "Admin dashboard and backend for hotel and tourist attraction reservations.",
    achievements: ["Analytics with Chart.js for tourism insights", "Full reservation management system"],
    technologies: ["Next.js", "Express.js", "MongoDB", "Chart.js"],
  },
]

export const academy = {
  institution: "Higher National School of Computer Science",
  degree: "Computer Systems Engineering",
  period: "Sep 2023 – 2028",
  location: "Sidi Bel Abbès, Algeria",
  coursework: ["Advanced Algorithms", "Distributed Systems", "Database Design", "Software Engineering", "System Architecture", "Microservices"],
  languages: [
    { language: "Arabic", level: "Native", proficiency: 100 },
    { language: "English", level: "Professional", proficiency: 85 },
    { language: "French", level: "Professional", proficiency: 80 },
  ],
}
