"use client";

import { useState, useMemo } from "react";
import { PortfolioCard } from "@/components/portfolio-card";
import { projects, type ProjectSource, type ProjectType } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function PortfolioPage() {
  const [selectedSource, setSelectedSource] = useState<ProjectSource | "all">("all");
  const [selectedType, setSelectedType] = useState<ProjectType | "all">("all");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const sourceMatch = selectedSource === "all" || project.source === selectedSource;
      const typeMatch = selectedType === "all" || project.type === selectedType;
      return sourceMatch && typeMatch;
    });
  }, [selectedSource, selectedType]);

  const sources: Array<ProjectSource | "all"> = ["all", "github", "notion", "google-drive"];
  const types: Array<ProjectType | "all"> = ["all", "web", "mobile", "data"];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Portfolio
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            A collection of my projects spanning web development, mobile apps, and data science.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Source filter */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Source
            </label>
            <div className="flex flex-wrap gap-2">
              {sources.map((source) => (
                <FilterButton
                  key={source}
                  active={selectedSource === source}
                  onClick={() => setSelectedSource(source)}
                  label={source === "all" ? "All Sources" : source === "google-drive" ? "Drive" : source}
                />
              ))}
            </div>
          </div>

          {/* Type filter */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Type
            </label>
            <div className="flex flex-wrap gap-2">
              {types.map((type) => (
                <FilterButton
                  key={type}
                  active={selectedType === type}
                  onClick={() => setSelectedType(type)}
                  label={type === "all" ? "All Types" : type}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}
        </p>

        {/* Projects grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <PortfolioCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg text-gray-600 dark:text-gray-400">No projects match the selected filters.</p>
            <Button
              variant="ghost"
              className="mt-4"
              onClick={() => {
                setSelectedSource("all");
                setSelectedType("all");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

interface FilterButtonProps {
  active: boolean;
  onClick: () => void;
  label: string;
}

function FilterButton({ active, onClick, label }: FilterButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "bg-red-500 text-gray-900 dark:text-white"
          : "bg-white/5 text-gray-600 dark:text-gray-400 hover:bg-white/10 hover:text-gray-900 dark:text-white"
      }`}
    >
      {label}
    </button>
  );
}
