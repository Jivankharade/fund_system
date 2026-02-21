import TransparencyPanel from "@/components/TransparencyPanel";
import { BarChart3 } from "lucide-react";

const AnalyticsPage = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <BarChart3 className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Analytics Dashboard</h1>
          <p className="text-sm text-slate-500">Real-time insights into governance and fund allocation</p>
        </div>
      </div>
      <TransparencyPanel />
    </div>
  );
};

export default AnalyticsPage;