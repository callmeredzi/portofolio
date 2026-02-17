"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RoadmapGoal } from "@/lib/data";
import { CheckCircle2, Clock, Circle } from "lucide-react";

interface TimelineProps {
  goals: RoadmapGoal[];
}

const statusConfig = {
  completed: {
    icon: CheckCircle2,
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
  },
  "in-progress": {
    icon: Clock,
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
  },
  planned: {
    icon: Circle,
    color: "text-gray-500 dark:text-gray-400",
    bgColor: "bg-gray-500/10 dark:bg-gray-500/10",
    borderColor: "border-gray-500/30 dark:border-gray-500/30",
  },
};

export function Timeline({ goals }: TimelineProps) {
  const sortedGoals = [...goals].sort((a, b) => {
    const statusOrder = { completed: 0, "in-progress": 1, planned: 2 };
    return statusOrder[a.status] - statusOrder[b.status];
  });

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-0 top-0 h-full w-px bg-gray-200 dark:bg-white/10 md:left-1/2 md:-translate-x-px" />

      <div className="space-y-8">
        {sortedGoals.map((goal, index) => (
          <TimelineItem key={goal.id} goal={goal} index={index} />
        ))}
      </div>
    </div>
  );
}

interface TimelineItemProps {
  goal: RoadmapGoal;
  index: number;
}

function TimelineItem({ goal, index }: TimelineItemProps) {
  const config = statusConfig[goal.status];
  const Icon = config.icon;
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      className={`relative flex items-center ${isLeft ? "md:flex-row-reverse" : ""} md:justify-between`}
    >
      {/* Content */}
      <div className="ml-8 md:ml-0 md:w-[calc(50%-2rem)]">
        <Card className={`${config.bgColor} ${config.borderColor}`}>
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="text-lg">{goal.title}</CardTitle>
              <Badge variant="secondary" className="shrink-0">
                {goal.quarter}
              </Badge>
            </div>
            <CardDescription>{goal.description}</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex items-center gap-2">
              <Icon className={`h-4 w-4 ${config.color}`} />
              <span className="text-sm font-medium capitalize text-gray-700 dark:text-gray-300">
                {goal.status.replace("-", " ")}
              </span>
              <span className="text-gray-500 dark:text-gray-500">•</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">{goal.category}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Dot on the line */}
      <div className="absolute left-0 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-red-500 dark:border-red-400 bg-white md:left-1/2">
        <div className="h-full w-full rounded-full bg-red-500 dark:bg-red-400 animate-pulse" />
      </div>
    </motion.div>
  );
}
