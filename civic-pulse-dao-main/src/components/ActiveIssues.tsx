import { useState, useEffect, useRef } from "react";
import {
  ThumbsUp,
  ExternalLink,
  MapPin,
  Filter,
  Loader2,
  Share2,
  Search,
  ArrowUpDown,
  ArrowUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { apiBase } from "@/lib/utils";

const defaultIssues = [
  {
    id: 1,
    title: "Main Road Pothole Repair",
    location: "Ward 1 - Central",
    votes: 142,
    priority: 85,
    category: "Road",
  },
  {
    id: 2,
    title: "Water Pipeline Leakage",
    location: "Ward 3 - South Zone",
    votes: 98,
    priority: 72,
    category: "Water",
  },
  {
    id: 3,
    title: "Streetlight Installation",
    location: "Ward 2 - North Zone",
    votes: 67,
    priority: 55,
    category: "Electric",
  },
  {
    id: 4,
    title: "Drainage System Blockage",
    location: "Ward 4 - East District",
    votes: 54,
    priority: 43,
    category: "Drainage",
  },
  {
    id: 5,
    title: "Park Renovation Request",
    location: "Ward 5 - West District",
    votes: 31,
    priority: 28,
    category: "Public",
  },
  {
    id: 6,
    title: "School Building Repair",
    location: "Ward 1 - Central",
    votes: 89,
    priority: 68,
    category: "Education",
  },
];

const categoryColors: Record<string, string> = {
  Road: "bg-amber-50 text-amber-700",
  Water: "bg-blue-50 text-blue-700",
  Electric: "bg-yellow-50 text-yellow-700",
  Drainage: "bg-slate-50 text-slate-700",
  Public: "bg-emerald-50 text-emerald-700",
  Education: "bg-indigo-50 text-indigo-700",
};

const ActiveIssues = () => {
  const [issues, setIssues] = useState(defaultIssues);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [votedIssues, setVotedIssues] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("votes");
  const [visibleCount, setVisibleCount] = useState(6);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [votingId, setVotingId] = useState<number | null>(null);
  const [confirmVoteIssue, setConfirmVoteIssue] = useState<{
    id: number;
    title: string;
  } | null>(null);
  const observerTarget = useRef<HTMLDivElement>(null);
  const BASE_URL = apiBase();

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${BASE_URL}/api/issues`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!cancelled && Array.isArray(data)) {
          type ApiIssue = {
            id: number;
            title: string;
            location?: string;
            votes?: number;
            category?: string;
          };
          const mapped = (data as ApiIssue[]).map((i) => ({
            id: i.id,
            title: i.title,
            location: i.location || "",
            votes: i.votes || 0,
            priority: Math.max(10, Math.min(95, (i.votes || 0) + 20)),
            category: i.category || "Public",
          }));
          setIssues(mapped);
        }
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Failed to load issues";
        console.warn("Using default issues due to API error:", msg);
        // if (!cancelled) setError(msg);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [BASE_URL]);

  const handleVote = async (id: number, title: string) => {
    if (votedIssues.includes(id) || votingId === id) return;

    setVotingId(id);
    try {
      const res = await fetch(`${BASE_URL}/api/votes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issueId: id, choice: "yes" }),
      });
      if (!res.ok) throw new Error("vote");
      const { issue } = await res.json();
      setIssues((prev) =>
        prev.map((i) => (i.id === issue.id ? { ...i, votes: issue.votes } : i)),
      );
      setVotedIssues((prev) => [...prev, id]);
      toast({ title: "Vote Cast", description: `You voted for "${title}"` });
    } catch (_) {
      // Fallback for demo
      setIssues((prev) =>
        prev.map((i) =>
          i.id === id ? { ...i, votes: (i.votes || 0) + 1 } : i,
        ),
      );
      setVotedIssues((prev) => [...prev, id]);
      toast({
        title: "Vote Cast (Demo)",
        description: `You voted for "${title}" (Local)`,
      });
    } finally {
      setVotingId(null);
    }
  };

  const onConfirmVote = () => {
    if (confirmVoteIssue) {
      handleVote(confirmVoteIssue.id, confirmVoteIssue.title);
      setConfirmVoteIssue(null);
    }
  };

  const handleShare = (title: string) => {
    toast({
      title: "Shared",
      description: `Link for "${title}" copied to clipboard`,
    });
  };

  const filteredIssues = issues
    .filter((issue) => {
      const matchesCategory =
        filter === "All"
          ? true
          : filter === "Voted"
            ? votedIssues.includes(issue.id)
            : issue.category === filter;
      const matchesSearch = issue.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "votes") return (b.votes || 0) - (a.votes || 0);
      if (sortBy === "priority") return (b.priority || 0) - (a.priority || 0);
      return 0;
    });

  useEffect(() => {
    setVisibleCount(6);
  }, [filter, searchQuery, sortBy]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < filteredIssues.length) {
          setVisibleCount((prev) => prev + 6);
        }
      },
      { threshold: 0.1 },
    );

    if (observerTarget.current) observer.observe(observerTarget.current);
    return () => observer.disconnect();
  }, [visibleCount, filteredIssues.length]);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const displayedIssues = filteredIssues.slice(0, visibleCount);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Search issues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-white border-slate-200"
          />
        </div>
        <div className="flex gap-2">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[160px] bg-white border-slate-200 text-slate-700 h-9 text-xs shadow-sm rounded-lg">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                <SelectValue placeholder="Sort by" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="votes">Most Voted</SelectItem>
              <SelectItem value="priority">Highest Priority</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-[180px] bg-white border-slate-200 text-slate-700 h-9 text-xs shadow-sm rounded-lg">
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-slate-500" />
                <SelectValue placeholder="Filter by Category" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Categories</SelectItem>
              <SelectItem value="Voted">Voted Issues</SelectItem>
              {Object.keys(categoryColors).map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading && (
        <div className="text-slate-500 text-sm">Loading issues...</div>
      )}
      {error && !loading && <div className="text-red-500 text-sm">{error}</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {displayedIssues.map((issue) => (
          <div
            key={issue.id}
            className="bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all duration-200 rounded-2xl p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500"
          >
            <div className="flex items-start justify-between">
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg ${categoryColors[issue.category]}`}
              >
                {issue.category}
              </span>
            </div>

            <div>
              <h3 className="font-bold text-slate-900 text-lg leading-tight mb-1">
                {issue.title}
              </h3>
              <div className="flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="w-3.5 h-3.5" />
                {issue.location}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs items-center">
                <span className="text-slate-500 font-medium">
                  Priority Score
                </span>
                <span className="text-slate-900 font-bold">
                  {issue.priority}%
                </span>
              </div>
              <Progress
                value={issue.priority}
                className="h-1.5 bg-slate-50"
                indicatorClassName="bg-blue-600"
              />
            </div>

            <div className="flex items-center justify-between pt-2 mt-auto">
              <div className="flex items-center gap-1.5 text-slate-600">
                <ThumbsUp className="w-4 h-4" />
                <span className="text-sm font-semibold">{issue.votes}</span>
              </div>

              <div className="flex gap-2">
                <Button
                  size="sm"
                  disabled={
                    votedIssues.includes(issue.id) || votingId === issue.id
                  }
                  className="h-9 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white shadow-none transition-colors"
                  onClick={() =>
                    setConfirmVoteIssue({ id: issue.id, title: issue.title })
                  }
                >
                  {votingId === issue.id ? (
                    <Loader2 className="w-3 h-3 animate-spin mr-2" />
                  ) : null}
                  {votedIssues.includes(issue.id)
                    ? "Voted"
                    : votingId === issue.id
                      ? "Voting..."
                      : "Vote"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-9 px-4 rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                >
                  Details
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-9 w-9 p-0 rounded-lg text-slate-400 hover:bg-slate-50 hover:text-slate-900"
                  onClick={() => handleShare(issue.title)}
                >
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filteredIssues.length && (
        <div ref={observerTarget} className="flex justify-center mt-6 py-4">
          <Loader2 className="w-6 h-6 animate-spin text-slate-400" />
        </div>
      )}

      {!loading && filteredIssues.length === 0 && (
        <div className="text-center py-12 text-slate-500 text-sm bg-slate-50 rounded-xl border border-slate-100 border-dashed">
          No issues found in this category.
        </div>
      )}

      <Dialog
        open={!!confirmVoteIssue}
        onOpenChange={(open) => !open && setConfirmVoteIssue(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Vote</DialogTitle>
            <DialogDescription>
              Are you sure you want to vote for "{confirmVoteIssue?.title}"?
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmVoteIssue(null)}>
              Cancel
            </Button>
            <Button onClick={onConfirmVote}>Confirm Vote</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {showBackToTop && (
        <Button
          className="fixed bottom-8 right-8 rounded-full w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white shadow-lg z-50 transition-all duration-300 animate-in fade-in zoom-in"
          onClick={scrollToTop}
        >
          <ArrowUp className="w-6 h-6" />
        </Button>
      )}
    </div>
  );
};

export default ActiveIssues;
