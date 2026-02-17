// Type definitions
export type ProjectSource = "github" | "notion" | "google-drive";
export type ProjectType = "web" | "mobile" | "data";
export type ContentCategory = "tech" | "economics";
export type ContentType = "book" | "journal" | "article";
export type GoalStatus = "completed" | "in-progress" | "planned";

export interface Project {
  id: string;
  title: string;
  description: string;
  source: ProjectSource;
  type: ProjectType;
  tags: string[];
  link: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  features: string[];
  link: string;
  image?: string;
}

export interface LibraryContent {
  id: string;
  title: string;
  author: string;
  type: ContentType;
  category: ContentCategory;
  description: string;
  year: number;
  link?: string;
}

export interface RoadmapGoal {
  id: string;
  title: string;
  description: string;
  status: GoalStatus;
  quarter: string;
  category: string;
}

// Mock data
export const projects: Project[] = [
  {
    id: "1",
    title: "Portfolio Website",
    description: "Personal portfolio built with Next.js 15, TypeScript, and Tailwind CSS. Features dark theme, glassmorphism UI, and smooth animations.",
    source: "github",
    type: "web",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    link: "https://github.com/redzi/portfolio",
  },
  {
    id: "2",
    title: "Economic Data Dashboard",
    description: "Real-time economic visualization dashboard tracking GDP, inflation, and market indicators across multiple regions.",
    source: "notion",
    type: "data",
    tags: ["Python", "Pandas", "Plotly", "API Integration"],
    link: "https://notion.redzi.dev/economic-dashboard",
  },
  {
    id: "3",
    title: "Finance Tracker Mobile",
    description: "Cross-platform mobile app for personal finance tracking with budget categorization and expense forecasting.",
    source: "github",
    type: "mobile",
    tags: ["React Native", "Firebase", "Charts"],
    link: "https://github.com/redzi/finance-tracker",
  },
  {
    id: "4",
    title: "Algorithmic Trading Models",
    description: "Collection of trading strategies and backtesting results stored in Google Drive with detailed performance analysis.",
    source: "google-drive",
    type: "data",
    tags: ["Python", "scikit-learn", "pandas", "backtesting"],
    link: "https://drive.google.com/drive/folders/trading-models",
  },
  {
    id: "5",
    title: "API Gateway Service",
    description: "High-performance API gateway with rate limiting, caching, and authentication middleware.",
    source: "github",
    type: "web",
    tags: ["Go", "Redis", "PostgreSQL", "gRPC"],
    link: "https://github.com/redzi/api-gateway",
  },
  {
    id: "6",
    title: "Market Sentiment Analyzer",
    description: "NLP-powered tool analyzing social media sentiment for financial market prediction.",
    source: "notion",
    type: "data",
    tags: ["NLP", "Transformers", "BERT", "FastAPI"],
    link: "https://notion.redzi.dev/sentiment-analyzer",
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Redzi CLI",
    description: "Developer productivity CLI tool for rapid project scaffolding, deployment automation, and workflow optimization.",
    price: "Free",
    features: [
      "Project scaffolding for 10+ frameworks",
      "One-click deployment to Vercel/Netlify",
      "Git workflow automation",
      "Custom plugin system",
    ],
    link: "https://github.com/redzi/redzi-cli",
  },
  {
    id: "2",
    name: "Focus Flow",
    description: "Pomodoro timer with task tracking and analytics. Built for developers who need deep work sessions.",
    price: "$9",
    features: [
      "Customizable timer intervals",
      "Task integration with GitHub Issues",
      "Productivity analytics",
      "Cross-platform desktop app",
    ],
    link: "https://focusflow.redzi.dev",
  },
  {
    id: "3",
    name: "EconCharts",
    description: "API providing normalized economic data with beautiful, embeddable chart visualizations.",
    price: "Free tier available",
    features: [
      "50+ economic indicators",
      "Historical data since 1900",
      "RESTful API",
      "Embeddable React components",
    ],
    link: "https://econcharts.redzi.dev",
  },
];

export const libraryContent: LibraryContent[] = [
  {
    id: "1",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    type: "book",
    category: "economics",
    description: "A groundbreaking tour of the mind that explains the two systems that drive the way we think.",
    year: 2011,
  },
  {
    id: "2",
    title: "Zero to One",
    author: "Peter Thiel",
    type: "book",
    category: "economics",
    description: "Notes on startups, or how to build the future. A guide to creating value in the 21st century.",
    year: 2014,
  },
  {
    id: "3",
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    type: "book",
    category: "tech",
    description: "The big ideas behind reliable, scalable, and maintainable systems.",
    year: 2017,
  },
  {
    id: "4",
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt & David Thomas",
    type: "book",
    category: "tech",
    description: "Your journey to mastery in software development.",
    year: 1999,
  },
  {
    id: "5",
    title: "Q1 2026 Market Analysis",
    author: "Redzi",
    type: "journal",
    category: "economics",
    description: "Personal analysis of Q1 2026 market trends, focusing on tech sector valuation and Fed policy impact.",
    year: 2026,
  },
  {
    id: "6",
    title: "Next.js App Router Patterns",
    author: "Redzi",
    type: "article",
    category: "tech",
    description: "Deep dive into Next.js 15 App Router patterns, server components, and optimal data fetching strategies.",
    year: 2026,
  },
  {
    id: "7",
    title: "Capital in the Twenty-First Century",
    author: "Thomas Piketty",
    type: "book",
    category: "economics",
    description: "A comprehensive analysis of wealth inequality and economic growth over the past three centuries.",
    year: 2013,
  },
  {
    id: "8",
    title: "Clean Architecture",
    author: "Robert C. Martin",
    type: "book",
    category: "tech",
    description: "A craftsman's guide to software structure and design.",
    year: 2017,
  },
];

export const roadmapGoals: RoadmapGoal[] = [
  {
    id: "1",
    title: "Launch Redzi CLI v2.0",
    description: "Add plugin marketplace, improved templates, and AI-powered project generation.",
    status: "in-progress",
    quarter: "Q1 2026",
    category: "Products",
  },
  {
    id: "2",
    title: "Complete Machine Learning Course",
    description: "Finish Andrew Ng's ML Specialization and build 3 practical projects.",
    status: "in-progress",
    quarter: "Q1 2026",
    category: "Learning",
  },
  {
    id: "3",
    title: "Build API SaaS MVP",
    description: "Launch minimal viable product for API aggregation service with 2 initial customers.",
    status: "planned",
    quarter: "Q2 2026",
    category: "Business",
  },
  {
    id: "4",
    title: "Publish 5 Technical Articles",
    description: "Write and publish in-depth articles on Next.js, Go, and distributed systems.",
    status: "planned",
    quarter: "Q2 2026",
    category: "Content",
  },
  {
    id: "5",
    title: "Launch Portfolio v2",
    description: "Complete frontend implementation with all planned features and optimizations.",
    status: "in-progress",
    quarter: "Q1 2026",
    category: "Portfolio",
  },
  {
    id: "6",
    title: "Read 12 Economics Books",
    description: "Complete reading list focusing on behavioral economics and monetary policy.",
    status: "completed",
    quarter: "Q4 2025",
    category: "Learning",
  },
  {
    id: "7",
    title: "Contribute to Major Open Source Project",
    description: "Submit and merge at least 3 meaningful PRs to a project with 10k+ stars.",
    status: "planned",
    quarter: "Q3 2026",
    category: "Growth",
  },
  {
    id: "8",
    title: "Build Real-time Trading Dashboard",
    description: "Create personal dashboard with live market data, custom indicators, and alerts.",
    status: "completed",
    quarter: "Q4 2025",
    category: "Projects",
  },
];
