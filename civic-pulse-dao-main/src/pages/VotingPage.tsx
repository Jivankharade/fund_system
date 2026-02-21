import { useEffect, useState } from "react";
import { ThumbsUp, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { apiBase } from "@/lib/utils";

const VotingPage = () => {
  const [issues, setIssues] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [votedIssues, setVotedIssues] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const savedVotes = localStorage.getItem("votedIssues");
    if (savedVotes) {
      try { setVotedIssues(JSON.parse(savedVotes)); } catch (e) { }
    }

    fetch(`${apiBase()}/api/issues`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const formatted = data.map(item => ({
            ...item,
            priority: Math.min(100, Math.round((item.votes / 100) * 100) || 10)
          }));
          setIssues(formatted);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleVote = async (issueId: number, title: string) => {
    if (votedIssues.includes(issueId)) return;

    try {
      const res = await fetch(`${apiBase()}/api/votes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issueId, choice: "yes" }),
      });
      if (res.ok) {
        toast({ title: "Vote Cast", description: `You voted for "${title}"` });
        setIssues(prev => prev.map(i => i.id === issueId ? { ...i, votes: i.votes + 1, priority: Math.min(100, i.priority + 5) } : i));

        const updatedVoted = [...votedIssues, issueId];
        setVotedIssues(updatedVoted);
        localStorage.setItem("votedIssues", JSON.stringify(updatedVoted));
      } else {
        throw new Error("Failed to vote");
      }
    } catch (err) {
      toast({ title: "Vote Failed", description: "Could not cast vote. Please try again." });
    }
  };

  const filteredIssues = issues.filter(issue => 
    issue.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Voting</h1>
          <p className="text-sm text-slate-500 mt-1">Vote on civic issues to prioritize community needs</p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search issues..." 
            className="pl-9 bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500 text-slate-900 placeholder:text-slate-400 rounded-xl transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-3">
        {loading && <div className="text-slate-500">Loading...</div>}
        {filteredIssues.map((issue) => (
          <div key={issue.id} className="bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 rounded-2xl p-6 flex items-center gap-6">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <h3 className="font-bold text-slate-900 text-base">{issue.title}</h3>
                <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">{issue.category}</span>
              </div>
              <p className="text-sm text-slate-500">{issue.location}</p>
              <div className="mt-3 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500 font-medium">Priority Score</span>
                  <span className="text-slate-900 font-bold">{issue.priority}%</span>
                </div>
                <Progress value={issue.priority} className="h-2 bg-slate-50" indicatorClassName="bg-blue-600" />
              </div>
            </div>

            <div className="flex flex-col items-center gap-2 shrink-0">
              <span className="text-xl font-display font-bold text-slate-900">{issue.votes}</span>
              <Button
                size="sm"
                className="gap-2 text-xs bg-slate-900 hover:bg-slate-800 text-white rounded-lg px-4 h-9 shadow-none transition-all"
                onClick={() => handleVote(issue.id, issue.title)}
                disabled={votedIssues.includes(issue.id)}
              >
                <ThumbsUp className="w-3 h-3" /> {votedIssues.includes(issue.id) ? "Voted" : "Vote"}
              </Button>
            </div>
          </div>
        ))}
        {!loading && filteredIssues.length === 0 && <div className="text-center py-12 text-slate-500 text-sm bg-slate-50 rounded-xl border border-slate-100 border-dashed">No issues found matching your search.</div>}
      </div>
    </div>
  );
};

export default VotingPage;
