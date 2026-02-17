"use client";

import { useState, useMemo } from "react";
import { LibraryCard } from "@/components/library-card";
import { libraryContent, type ContentType, type ContentCategory } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function LibraryContent() {
  const [selectedType, setSelectedType] = useState<ContentType | "all">("all");
  const [selectedCategory, setSelectedCategory] = useState<ContentCategory | "all">("all");

  const filteredContent = useMemo(() => {
    return libraryContent.filter((item) => {
      const typeMatch = selectedType === "all" || item.type === selectedType;
      const categoryMatch = selectedCategory === "all" || item.category === selectedCategory;
      return typeMatch && categoryMatch;
    });
  }, [selectedType, selectedCategory]);

  const types: Array<ContentType | "all"> = ["all", "book", "journal", "article"];
  const categories: Array<ContentCategory | "all"> = ["all", "tech", "economics"];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Library
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            A curated collection of books, journals, and articles that have shaped my understanding
            of technology and economics.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          {/* Type filter */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Content Type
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

          {/* Category filter */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <FilterButton
                  key={category}
                  active={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  label={category === "all" ? "All Categories" : category}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredContent.length} item{filteredContent.length !== 1 ? "s" : ""}
        </p>

        {/* Content grid */}
        {filteredContent.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredContent.map((item) => (
              <LibraryCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg text-gray-600 dark:text-gray-400">No content matches the selected filters.</p>
            <Button
              variant="ghost"
              className="mt-4"
              onClick={() => {
                setSelectedType("all");
                setSelectedCategory("all");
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
