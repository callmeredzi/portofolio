"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const experiences = [
  {
    id: "1",
    company: "Tech Startup",
    position: "Frontend Developer",
    period: "2023 - Present",
    description: "Leading frontend development for web applications using Next.js and TypeScript. Building responsive and performant user interfaces.",
    type: "Full-time",
    location: "Jakarta, Indonesia",
  },
  {
    id: "2",
    company: "Digital Agency",
    position: "Web Developer Intern",
    period: "2022 - 2023",
    description: "Developed and maintained multiple client websites using React, Vue.js, and WordPress. Collaborated with design team on UI/UX improvements.",
    type: "Internship",
    location: "Jakarta, Indonesia",
  },
  {
    id: "3",
    company: "Freelance",
    position: "Full Stack Developer",
    period: "2021 - Present",
    description: "Building web applications and providing consulting services for small businesses and startups. Specialized in modern web technologies.",
    type: "Freelance",
    location: "Remote",
  },
];

export default function ExperiencePage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Experience
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            My professional journey and work experience in technology and development.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <CardTitle className="text-xl">{exp.position}</CardTitle>
                      <CardDescription className="text-base font-medium text-gray-700 dark:text-gray-300">
                        {exp.company}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="inline-flex items-center rounded-full bg-red-500/10 border border-red-500/30 px-3 py-1 text-xs font-medium text-red-600 dark:text-red-400">
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-gray-200 dark:bg-white/10 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                      {exp.period}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {exp.description}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 111-11.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span>{exp.location}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
