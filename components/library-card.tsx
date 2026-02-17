"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LibraryContent } from "@/lib/data";
import { BookOpen, FileText, Newspaper } from "lucide-react";

interface LibraryCardProps {
  item: LibraryContent;
}

const typeIcons = {
  book: BookOpen,
  journal: FileText,
  article: Newspaper,
};

const categoryBadgeVariant = {
  tech: "github" as const,
  economics: "silver" as const,
};

export function LibraryCard({ item }: LibraryCardProps) {
  const Icon = typeIcons[item.type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <Card className="h-full">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Icon className="h-5 w-5 text-red-600 dark:text-red-400" />
              <CardTitle className="text-lg capitalize">{item.title}</CardTitle>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant={categoryBadgeVariant[item.category]} className="capitalize">
              {item.category}
            </Badge>
            <Badge variant="secondary" className="capitalize">
              {item.type}
            </Badge>
          </div>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{item.description}</p>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-500">by {item.author}</span>
            <span className="text-gray-500 dark:text-gray-500">{item.year}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
