import { useState, useEffect } from "react";
import { Trophy, Medal, Award } from "lucide-react";
import { apiBase } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { NavLink } from "react-router-dom";

interface Contributor {
  rank: number;
  name: string;
  points: number;
  issues: number;
  votes: number;
}

const defaultContributors: Contributor[] = [
  { rank: 1, name: "Alex Rivera", points: 1250, issues: 42, votes: 156 },
  { rank: 2, name: "Sarah Chen", points: 980, issues: 38, votes: 142 },
  { rank: 3, name: "Mike Johnson", points: 850, issues: 25, votes: 98 },
  { rank: 4, name: "Emily Davis", points: 720, issues: 19, votes: 87 },
  { rank: 5, name: "David Wilson", points: 650, issues: 15, votes: 76 },
];

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Trophy className="w-5 h-5 text-yellow-500" />;
    case 2:
      return <Medal className="w-5 h-5 text-slate-400" />;
    case 3:
      return <Award className="w-5 h-5 text-amber-600" />;
    default:
      return (
        <span className="text-slate-500 font-bold w-5 text-center">{rank}</span>
      );
  }
};

const CommunityLeaderboard = () => {
  const [contributors, setContributors] =
    useState<Contributor[]>(defaultContributors);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContributors = async () => {
      try {
        const res = await fetch(`${apiBase()}/api/contributors`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            // Ensure rank is present or derive it from index
            const mapped = data.map((item: any, index: number) => ({
              ...item,
              rank: item.rank || index + 1,
            }));
            setContributors(mapped);
          }
        }
      } catch (error) {
        console.error("Failed to fetch leaderboard, using defaults:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchContributors();
  }, []);

  return (
    <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="w-5 h-5 text-slate-400" />
        <h3 className="text-lg font-bold text-slate-900">Top Contributors</h3>
      </div>
      <div className="space-y-4">
        {loading ? (
          <div className="text-slate-500 text-sm">Loading leaderboard...</div>
        ) : (
          contributors.map((user) => (
            <div
              key={user.rank}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-8 h-8 bg-slate-50 rounded-full shrink-0">
                  {getRankIcon(user.rank)}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {user.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {user.issues} issues • {user.votes} votes
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="text-right">
                  <span className="text-sm font-bold text-blue-600">
                    {user.points}
                  </span>
                  <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">
                    Points
                  </p>
                </div>
                <NavLink to={`/profile/${encodeURIComponent(user.name)}`}>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-6 text-[10px] px-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                  >
                    View Profile
                  </Button>
                </NavLink>
              </div>
            </div>
          ))
        )}
        {!loading && contributors.length === 0 && (
          <div className="text-slate-500 text-sm italic">
            No contributors found.
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityLeaderboard;
