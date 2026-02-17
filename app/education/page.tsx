"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description: string;
  icon: string;
}

const educationData: EducationItem[] = [
  {
    id: "1",
    institution: "Universitas Indonesia",
    degree: "Master of Computer Science (M.Kom)",
    period: "2021 - 2024",
    description: "Specialized in Software Engineering and Web Technologies. Thesis on modern web application architecture and performance optimization.",
    icon: "🎓",
  },
  {
    id: "2",
    institution: "Universitas Indonesia",
    degree: "Bachelor of Computer Science (S.Kom)",
    period: "2017 - 2021",
    description: "Focused on Software Engineering, Algorithms, and Database Systems. Graduated with honors.",
    icon: "🎓",
  },
  {
    id: "3",
    institution: "SMA Negeri 1 Jakarta",
    degree: "Senior High School Diploma",
    period: "2014 - 2017",
    description: "Major in Natural Sciences with focus on Mathematics and Computer Science. Graduated with highest distinction.",
    icon: "🏫",
  },
  {
    id: "4",
    institution: "SMP Negeri 1 Jakarta",
    degree: "Junior High School Diploma",
    period: "2011 - 2014",
    description: "Built strong foundation in Mathematics, Sciences, and Languages. Active in school clubs and competitions.",
    icon: "🏫",
  },
  {
    id: "5",
    institution: "SD Negeri 1 Jakarta",
    degree: "Elementary School Diploma",
    period: "2005 - 2011",
    description: "Early education focusing on fundamental subjects and character development. Consistent academic achievement.",
    icon: "📚",
  },
];

export default function EducationPage() {
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const [timelineProgress, setTimelineProgress] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Intersection Observer for cards
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
    );

    observerRef.current = observer;

    const items = document.querySelectorAll(".education-item");
    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
    };
  }, []);

  useEffect(() => {
    // Timeline progress animation on scroll
    const handleScroll = () => {
      if (!timelineRef.current) return;

      const rect = timelineRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const timelineHeight = timelineRef.current.offsetHeight;

      // Calculate progress based on scroll position
      const scrolled = windowHeight - rect.top;
      const progress = Math.min(Math.max(scrolled / (timelineHeight + windowHeight / 2), 0), 1);

      setTimelineProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen py-20 bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Education
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            My academic journey from elementary school to master&apos;s degree.
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Vertical Line with Gradient */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 md:left-1/2 md:-translate-x-1/2">
            {/* Background line */}
            <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800" />
            {/* Animated gradient line */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-red-500 via-red-400 to-gray-400 dark:from-red-400 dark:via-red-500 dark:to-gray-600 transition-all duration-300"
              style={{ height: `${timelineProgress * 100}%` }}
            />
          </div>

          {/* Education Items */}
          <div className="space-y-12 py-8">
            {educationData.map((item, index) => {
              const isVisible = visibleItems.has(item.id);
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  id={item.id}
                  className="education-item relative flex items-center md:justify-between"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(30px)",
                    transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
                    transitionDelay: `${index * 0.1}s`,
                  }}
                >
                  {/* Card */}
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                    <Card className="group relative overflow-hidden border-gray-200 dark:border-white/10 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:shadow-red-500/10 hover:-translate-y-1">
                      {/* Hover glow effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 to-red-500/0 group-hover:from-red-500/5 group-hover:to-red-500/10 transition-all duration-500" />

                      <CardHeader className="relative pb-4">
                        {/* Icon badge */}
                        <div className="absolute -top-3 -right-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-600 text-xl shadow-lg shadow-red-500/30">
                          {item.icon}
                        </div>

                        <CardTitle className="text-lg font-semibold text-gray-900 dark:text-white">
                          {item.degree}
                        </CardTitle>
                        <p className="text-sm font-medium text-red-600 dark:text-red-400">
                          {item.institution}
                        </p>
                      </CardHeader>

                      <CardContent className="relative pt-0">
                        <div className="mb-3 inline-flex items-center rounded-full bg-gray-100 dark:bg-white/10 px-3 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                          {item.period}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline Dot */}
                  <div
                    className={`absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 transition-all duration-500 md:left-1/2 ${
                      isVisible
                        ? "border-red-500 bg-red-500 shadow-lg shadow-red-500/50 scale-110"
                        : "border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
                    }`}
                  >
                    {/* Pulsing effect when visible */}
                    {isVisible && (
                      <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-75" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom completion indicator */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span className={`h-2 w-2 rounded-full transition-all duration-300 ${timelineProgress >= 0.95 ? "bg-green-500 scale-125" : "bg-gray-300 dark:bg-gray-700"}`} />
            <span>{timelineProgress >= 0.95 ? "Complete Journey" : "Scroll to explore"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
