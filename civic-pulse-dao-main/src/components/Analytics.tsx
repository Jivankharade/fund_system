import StatsCards from "./StatsCards";
import TransparencyPanel from "./TransparencyPanel";

const Analytics = () => {
  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-gray-900">Analytics & Insights</h2>
      
      <StatsCards />
      <TransparencyPanel />
    </div>
  );
};

export default Analytics;