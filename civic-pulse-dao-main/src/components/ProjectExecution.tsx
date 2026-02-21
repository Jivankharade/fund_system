import { useState, useEffect } from "react";
import { CheckCircle2, Clock, Circle, ArrowRight, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import AllocateFundsModal from "./AllocateFundsModal";
import { apiBase } from "@/lib/utils";

export type MilestoneStatus = "completed" | "in-progress" | "pending";

export interface Milestone {
  id: number;
  title: string;
  status: MilestoneStatus;
  funds: string;
}

const statusConfig: Record<
  MilestoneStatus,
  { icon: typeof Circle; label: string; color: string }
> = {
  completed: {
    icon: CheckCircle2,
    label: "Completed",
    color: "text-emerald-600",
  },
  "in-progress": { icon: Clock, label: "In Progress", color: "text-blue-600" },
  pending: { icon: Circle, label: "Pending", color: "text-slate-300" },
};

interface ProjectExecutionProps {
  projectId?: number | string;
  milestones?: Milestone[];
  title?: string;
  totalFunds?: string;
}

const ProjectExecution = ({
  projectId,
  milestones: propMilestones,
  title: propTitle,
  totalFunds: propTotalFunds,
}: ProjectExecutionProps) => {
  const [milestones, setMilestones] = useState<Milestone[]>(
    propMilestones || [],
  );
  const [title, setTitle] = useState(propTitle || "");
  const [totalFunds, setTotalFunds] = useState(propTotalFunds || "");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (propMilestones) setMilestones(propMilestones);
    if (propTitle) setTitle(propTitle);
    if (propTotalFunds) setTotalFunds(propTotalFunds);
  }, [propMilestones, propTitle, propTotalFunds]);

  useEffect(() => {
    if (!projectId || (propMilestones && propTitle)) return;

    const fetchProject = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${apiBase()}/api/projects/${projectId}`);
        if (res.ok) {
          const data = await res.json();
          setTitle(data.name || "Untitled Project");
          setTotalFunds(data.budgetEth ? `Ξ ${data.budgetEth}` : "Ξ 0.00");
          setMilestones(data.milestones || []);
        }
      } catch (error) {
        console.error("Failed to fetch project:", error);
        // Mock data fallback
        setTitle("Community Center Renovation");
        setTotalFunds("Ξ 45.00");
        setMilestones([
            { id: 1, title: "Planning & Design", status: "completed", funds: "Ξ 5.00" },
            { id: 2, title: "Material Procurement", status: "in-progress", funds: "Ξ 15.00" },
            { id: 3, title: "Construction Phase 1", status: "pending", funds: "Ξ 15.00" },
            { id: 4, title: "Final Inspection", status: "pending", funds: "Ξ 10.00" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId, propMilestones, propTitle]);

  const completedCount = milestones.filter(
    (m) => m.status === "completed",
  ).length;
  const hasInProgress = milestones.some((m) => m.status === "in-progress");
  const progressPercent =
    milestones.length === 0
      ? 0
      : Math.min(
          100,
          (completedCount / milestones.length) * 100 + (hasInProgress ? 10 : 0),
        );

  const [isGov, setIsGov] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const checkRole = () => {
      setIsGov(localStorage.getItem("user-role") === "government");
    };
    checkRole();
    window.addEventListener("user-role-updated", checkRole);
    return () => window.removeEventListener("user-role-updated", checkRole);
  }, []);

  if (loading) {
    return (
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-8 text-center">
        <p className="text-slate-500">Loading project details...</p>
      </div>
    );
  }

  if (!title && !loading && milestones.length === 0) {
    return null;
  }

  return (
    <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 tracking-tight">
            Project Execution
          </h2>
          <p className="text-sm text-slate-500 mt-1">{title}</p>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className="text-right">
            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">
              Allocated
            </p>
            <p className="font-display font-bold text-blue-600 text-xl">
              {totalFunds}
            </p>
          </div>
          {isGov && (
            <Button
              size="sm"
              variant="outline"
              className="h-9 text-xs border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg"
              onClick={() => setIsModalOpen(true)}
            >
              <Wallet className="w-3.5 h-3.5 mr-2 text-slate-400" /> Allocate
              Funds
            </Button>
          )}
        </div>
      </div>

      <div className="mb-8">
        <div className="flex justify-between text-xs mb-2 items-center">
          <span className="text-slate-500 font-medium">
            Fund Release Progress
          </span>
          <span className="text-slate-900 font-bold">
            {Math.round(progressPercent)}%
          </span>
        </div>
        <Progress
          value={progressPercent}
          className="h-2.5 bg-slate-50"
          indicatorClassName="bg-emerald-500"
        />
      </div>

      <ul className="space-y-4">
        {milestones.map((milestone, i) => {
          const config = statusConfig[milestone.status];
          const Icon = config.icon;
          return (
            <li
              key={milestone.id}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                milestone.status === "in-progress"
                  ? "bg-blue-50/30 border-blue-100"
                  : "bg-white border-slate-100 hover:border-slate-200"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  milestone.status === "completed"
                    ? "bg-emerald-100 text-emerald-600"
                    : milestone.status === "in-progress"
                      ? "bg-blue-100 text-blue-600"
                      : "bg-slate-100 text-slate-400"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900">
                  {milestone.title}
                </p>
                <p className={`text-xs font-medium mt-0.5 ${config.color}`}>
                  {config.label}
                </p>
              </div>

              <div className="text-right flex flex-col items-end gap-1">
                <span className="text-sm font-bold text-slate-900 font-mono">
                  {milestone.funds}
                </span>
                {milestone.status === "in-progress" && isGov && (
                  <Button
                    size="sm"
                    className="h-7 px-3 text-[10px] bg-slate-900 hover:bg-slate-800 text-white shadow-none rounded-md"
                    onClick={() =>
                      toast({
                        title: "Milestone Approved",
                        description:
                          "Construction Phase 1 approved for fund release.",
                      })
                    }
                  >
                    Approve
                  </Button>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <AllocateFundsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projectTitle={title}
        projectId={projectId}
      />
    </div>
  );
};

export default ProjectExecution;
