import StatsCards from "@/components/StatsCards";
import ActiveIssues from "@/components/ActiveIssues";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import { PlusCircle, ArrowRight } from "lucide-react";

const HomePage = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Hero / Action Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Welcome to Civic Pulse
          </h1>
          <p className="text-slate-500 mt-1 max-w-xl">
            Participate in your local governance. Report issues, vote on priorities, and track public spending transparently.
          </p>
        </div>
        <NavLink to="/submit-issue">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all h-12 px-6 text-base font-semibold">
            <PlusCircle className="mr-2 w-5 h-5" />
            Submit New Issue
          </Button>
        </NavLink>
      </div>

      <StatsCards />
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Latest Community Issues</h2>
          <NavLink to="/active-issues" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center">
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </NavLink>
        </div>
        <ActiveIssues />
      </div>
    </div>
  );
};

export default HomePage;
