import { useEffect, useState } from "react";
import ProjectExecution from "@/components/ProjectExecution";
import { apiBase } from "@/lib/utils";

const ProjectsPage = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${apiBase()}/api/projects`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProjects(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900">
          Projects
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Track ongoing project milestones and fund releases
        </p>
      </div>
      {loading && <div className="text-slate-500">Loading projects...</div>}
      {projects.map((project) => (
        <ProjectExecution
          key={project.id}
          projectId={project.id}
          title={project.name}
          totalFunds={`Ξ ${project.budgetEth}`}
          milestones={project.milestones}
        />
      ))}
      {!loading && projects.length === 0 && (
        <div className="text-center py-12 text-slate-500 text-sm bg-white border border-slate-100 shadow-sm rounded-2xl">
          No ongoing projects found.
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
