import { useState, useEffect } from "react";
import { ThumbsUp, MapPin, Eye, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { apiBase } from "@/lib/utils";

const defaultIssues = [
  { id: 1, title: "Main Road Pothole Repair", description: "Multiple potholes causing traffic delays and vehicle damage near central junction.", location: "Ward 1 - Central", votes: 142, status: "Active", category: "Road", image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=400&h=200&fit=crop" },
  { id: 2, title: "Water Pipeline Leakage", description: "Persistent leakage from main supply line affecting over 200 households.", location: "Ward 3 - South Zone", votes: 98, status: "In Progress", category: "Water", image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=200&fit=crop" },
  { id: 3, title: "Streetlight Installation", description: "Dark zones reported along 2km stretch of north ring road.", location: "Ward 2 - North Zone", votes: 67, status: "Active", category: "Electric", image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=200&fit=crop" },
  { id: 4, title: "Drainage System Blockage", description: "Seasonal flooding due to blocked storm drains in east residential area.", location: "Ward 4 - East District", votes: 54, status: "Completed", category: "Drainage", image: "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=400&h=200&fit=crop" },
  { id: 5, title: "Park Renovation Request", description: "Community park needs new playground equipment and landscaping updates.", location: "Ward 5 - West District", votes: 31, status: "Active", category: "Public", image: "https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?w=400&h=200&fit=crop" },
  { id: 6, title: "School Building Repair", description: "Cracked walls and leaking roof in the main hall of Ward 1 public school.", location: "Ward 1 - Central", votes: 89, status: "In Progress", category: "Education", image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=400&h=200&fit=crop" },
];

const statusStyles: Record<string, string> = {
  Active: "bg-primary/15 text-primary border-primary/30",
  "In Progress": "bg-warning/15 text-warning border-warning/30",
  Completed: "bg-success/15 text-success border-success/30",
};

type Issue = typeof defaultIssues[number];

const ActiveIssuesPage = () => {
  const [issues, setIssues] = useState<Issue[]>(defaultIssues);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [votedIssues, setVotedIssues] = useState<number[]>([]);
  const BASE_URL = apiBase();

  useEffect(() => {
    const savedVotes = localStorage.getItem("votedIssues");
    if (savedVotes) {
      try { setVotedIssues(JSON.parse(savedVotes)); } catch (e) { }
    }

    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${BASE_URL}/api/issues`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled && Array.isArray(data)) setIssues(data);
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Failed to load issues";
        if (!cancelled) setError(msg);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [BASE_URL]);

  const filteredIssues = filter === "All" ? issues : issues.filter((issue) => issue.category === filter);

  return (
    <div className="space-y-6">
      {loading && <div>Loading…</div>}
      {error && !loading && <div className="text-destructive">{error}</div>}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Active Issues</h1>
          <p className="text-sm text-muted-foreground mt-1">{filteredIssues.length} civic issues reported by the community</p>
        </div>
        <div className="flex justify-end">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px] bg-white border-slate-200 text-slate-700 h-9 text-xs shadow-sm rounded-lg">
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-slate-500" />
                <SelectValue placeholder="Filter by Category" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Categories</SelectItem>
              {["Road", "Water", "Electric", "Drainage", "Public", "Education"].map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredIssues.map((issue) => (
          <div key={issue.id} className="glass-card-hover rounded-xl overflow-hidden flex flex-col">
            <div className="h-40 overflow-hidden">
              <img
                src={issue.image}
                alt={issue.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
            <div className="p-5 flex flex-col gap-3 flex-1">
              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center text-xs px-2.5 py-0.5 rounded-full border font-semibold ${statusStyles[issue.status] || statusStyles["Active"]}`}>
                  {issue.status || "Active"}
                </span>
                <span className="text-xs text-muted-foreground">#{issue.id}</span>
              </div>
              <h3 className="font-semibold text-foreground text-sm leading-tight">{issue.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{issue.description}</p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" />
                {issue.location}
              </div>
              <div className="flex items-center justify-between pt-2 mt-auto border-t border-border/30">
                <span className="text-xs text-muted-foreground">{issue.votes} votes</span>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 gap-1.5 text-xs border-primary/30 hover:bg-primary/10 text-foreground"
                    onClick={async () => {
                      if (votedIssues.includes(issue.id)) return;
                      try {
                        const res = await fetch(`${BASE_URL}/api/votes`, {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ issueId: issue.id, choice: "yes" }),
                        });
                        if (!res.ok) throw new Error("vote");
                        const { issue: updated } = await res.json();
                        setIssues((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
                        toast({ title: "Vote Cast", description: `You voted for "${issue.title}"` });

                        const updatedVoted = [...votedIssues, issue.id];
                        setVotedIssues(updatedVoted);
                        localStorage.setItem("votedIssues", JSON.stringify(updatedVoted));
                      } catch (_) {
                        toast({ title: "Vote Failed", description: "Unable to record your vote" });
                      }
                    }}
                    disabled={votedIssues.includes(issue.id)}
                  >
                    <ThumbsUp className="w-3 h-3" /> {votedIssues.includes(issue.id) ? "Voted" : "Vote"}
                  </Button>
                  <Button size="sm" variant="ghost" className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground" onClick={() => toast({ title: "Issue Details", description: issue.description })}>
                    <Eye className="w-3 h-3" /> Details
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!loading && filteredIssues.length === 0 && (
        <div className="text-center py-12 text-muted-foreground text-sm bg-secondary/20 rounded-xl border border-border/50 border-dashed">
          No issues found in this category.
        </div>
      )}
    </div>
  );
};

export default ActiveIssuesPage;
