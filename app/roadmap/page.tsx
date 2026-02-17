import { Timeline } from "@/components/timeline";
import { roadmapGoals } from "@/lib/data";

export const metadata = {
  title: "Roadmap",
  description: "Track my progress on current goals and future plans.",
};

export default function RoadmapPage() {
  return (
    <div className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Roadmap
          </h1>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            A transparent view of my goals, progress, and plans. This is my commitment to
            continuous learning and growth.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            label="Completed"
            value={roadmapGoals.filter((g) => g.status === "completed").length}
            color="green"
          />
          <StatCard
            label="In Progress"
            value={roadmapGoals.filter((g) => g.status === "in-progress").length}
            color="red"
          />
          <StatCard
            label="Planned"
            value={roadmapGoals.filter((g) => g.status === "planned").length}
            color="gray"
          />
        </div>

        {/* Timeline */}
        <div className="mx-auto max-w-4xl">
          <Timeline goals={roadmapGoals} />
        </div>

        {/* Legend */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
          <LegendItem color="green" label="Completed" />
          <LegendItem color="red" label="In Progress" />
          <LegendItem color="gray" label="Planned" />
        </div>
      </div>
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: number;
  color: "green" | "red" | "gray";
}

function StatCard({ label, value, color }: StatCardProps) {
  const colorStyles = {
    green: "from-green-500/20 to-green-500/5 border-green-500/30",
    red: "from-red-500/20 to-red-500/5 border-red-500/30",
    gray: "from-gray-500/20 to-gray-500/5 border-gray-500/30",
  };

  return (
    <div className={`rounded-xl border bg-gradient-to-br p-6 ${colorStyles[color]}`}>
      <div className="text-center">
        <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{label}</p>
      </div>
    </div>
  );
}

interface LegendItemProps {
  color: "green" | "red" | "gray";
  label: string;
}

function LegendItem({ color, label }: LegendItemProps) {
  const colorClasses = {
    green: "bg-green-400",
    red: "bg-red-400",
    gray: "bg-gray-400",
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`h-3 w-3 rounded-full ${colorClasses[color]}`} />
      <span>{label}</span>
    </div>
  );
}
