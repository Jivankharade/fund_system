import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/NavLink";
import ActiveIssues from "./ActiveIssues";

const Home = () => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold text-gray-900">Welcome to Civic Pulse</h1>
          <p className="text-gray-500 max-w-lg">
            Report a civic issue and improve your community. Your voice matters in shaping our city's future.
          </p>
        </div>
        <NavLink to="/submit-issue">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-6 h-auto text-base shadow-md hover:shadow-lg transition-all">
            Submit Issue <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </NavLink>
      </div>

      <ActiveIssues />
    </div>
  );
};

export default Home;