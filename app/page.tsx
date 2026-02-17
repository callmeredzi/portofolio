import { Hero } from "@/components/hero";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Database, Smartphone, BookOpen, Target, Mail } from "lucide-react";

export default function Home() {
  const highlights = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Building modern web applications with Next.js, React, Go, and Python.",
    },
    {
      icon: Database,
      title: "Data Science",
      description: "Economic analysis, visualization, and machine learning models.",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Cross-platform apps using React Native and Flutter.",
    },
    {
      icon: BookOpen,
      title: "Knowledge Library",
      description: "Curated collection of books, articles, and research on tech and economics.",
    },
    {
      icon: Target,
      title: "Goal Tracking",
      description: "Transparent roadmap showing current projects and future plans.",
    },
    {
      icon: Mail,
      title: "Open to Connect",
      description: "Always interested in discussing tech, economics, and new opportunities.",
    },
  ];

  return (
    <>
      <Hero />

      {/* Highlights Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              What I Do
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              Bridging the gap between technology and economics
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item, index) => (
              <HighlightCard key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                A selection of recent work across various domains
              </p>
            </div>
            <Link
              href="/portfolio"
              className="hidden sm:inline-flex items-center text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
            >
              View all projects
              <svg
                className="ml-2 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <FeaturedProjectCard
              title="Portfolio Website"
              description="Personal portfolio built with Next.js 15, TypeScript, and Tailwind CSS."
              tags={["Next.js", "TypeScript", "Framer Motion"]}
              source="GitHub"
              index={0}
            />
            <FeaturedProjectCard
              title="Economic Dashboard"
              description="Real-time economic visualization dashboard tracking key indicators."
              tags={["Python", "Plotly", "API Integration"]}
              source="Notion"
              index={1}
            />
            <FeaturedProjectCard
              title="Redzi CLI"
              description="Developer productivity tool for rapid project scaffolding and deployment."
              tags={["Go", "CLI", "Automation"]}
              source="GitHub"
              index={2}
            />
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/portfolio"
              className="inline-flex items-center text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
            >
              View all projects
              <svg
                className="ml-2 h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

interface HighlightCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

function HighlightCard({ icon: Icon, title, description }: HighlightCardProps) {
  return (
    <Card className="glass group hover:bg-gray-50 dark:hover:bg-white/10">
      <CardHeader>
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-red-500/10 dark:bg-red-500/10 group-hover:bg-red-500/20 transition-colors">
          <Icon className="h-6 w-6 text-red-600 dark:text-red-400" />
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="text-base">{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

interface FeaturedProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  source: string;
  index: number;
}

function FeaturedProjectCard({
  title,
  description,
  tags,
  source,
  index,
}: FeaturedProjectCardProps) {
  return (
    <Link href="/portfolio">
      <Card className="h-full glass hover:border-red-400/30 transition-all cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between gap-2 mb-2">
            <CardTitle className="text-lg">{title}</CardTitle>
            <Badge variant="secondary" className="shrink-0 text-xs">
              {source}
            </Badge>
          </div>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="ghost" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
