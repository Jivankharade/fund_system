import { useState, useEffect } from "react";
import { Coins, AlertTriangle, FolderKanban, ArrowUpRight } from "lucide-react";
import { apiBase } from "@/lib/utils";

const defaultStats = [
  {
    label: "Total Treasury",
    value: "Ξ 2,450.00",
    change: "+12.5%",
    icon: Coins,
    accent: "primary",
  },
  {
    label: "Active Issues",
    value: "24",
    change: "+3 this week",
    icon: AlertTriangle,
    accent: "warning" as const,
  },
  {
    label: "Ongoing Projects",
    value: "8",
    change: "2 near completion",
    icon: FolderKanban,
    accent: "accent" as const,
  },
  {
    label: "Funds Released",
    value: "Ξ 890.50",
    change: "36.3% of treasury",
    icon: ArrowUpRight,
    accent: "success" as const,
  },
];

const accentStyles = {
  primary: "bg-blue-50 text-blue-600",
  warning: "bg-amber-50 text-amber-600",
  accent: "bg-indigo-50 text-indigo-600",
  success: "bg-emerald-50 text-emerald-600",
};

const StatsCards = () => {
  const [stats, setStats] = useState(defaultStats);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${apiBase()}/api/stats`);
        if (res.ok) {
          const data = await res.json();
          setStats([
            {
              label: "Total Treasury",
              value: data.totalTreasury || "Ξ 2,450.00",
              change: data.treasuryChange || "+12.5%",
              icon: Coins,
              accent: "primary",
            },
            {
              label: "Active Issues",
              value: data.activeIssuesCount?.toString() || "24",
              change: data.activeIssuesChange || "+3 this week",
              icon: AlertTriangle,
              accent: "warning",
            },
            {
              label: "Ongoing Projects",
              value: data.ongoingProjectsCount?.toString() || "8",
              change: data.projectsChange || "2 near completion",
              icon: FolderKanban,
              accent: "accent",
            },
            {
              label: "Funds Released",
              value: data.fundsReleased || "Ξ 890.50",
              change: data.fundsReleasedChange || "36.3% of treasury",
              icon: ArrowUpRight,
              accent: "success",
            },
          ]);
        }
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 hover:shadow-md transition-all duration-200"
        >
          <div className="flex items-start justify-between mb-3">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${accentStyles[stat.accent]}`}
            >
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1 tracking-wide">
            {stat.label}
          </p>
          <p className="font-display text-3xl font-bold text-slate-900 tracking-tight">
            {stat.value}
          </p>
          <p className="text-xs font-medium text-slate-400 mt-2">
            {stat.change}
          </p>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
