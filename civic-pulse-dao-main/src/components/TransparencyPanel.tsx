import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { ExternalLink } from "lucide-react";
import BlockchainInfo from "./BlockchainInfo";

const barData = [
  { name: "Roads", allocated: 420, released: 280 },
  { name: "Water", allocated: 310, released: 190 },
  { name: "Electric", allocated: 180, released: 120 },
  { name: "Drainage", allocated: 240, released: 95 },
  { name: "Public", allocated: 150, released: 60 },
  { name: "Education", allocated: 200, released: 145 },
];

const pieData = [
  { name: "Roads", value: 420 },
  { name: "Water", value: 310 },
  { name: "Electric", value: 180 },
  { name: "Drainage", value: 240 },
  { name: "Public", value: 150 },
  { name: "Education", value: 200 },
];

const PIE_COLORS = [
  "hsl(199, 89%, 48%)",
  "hsl(262, 83%, 58%)",
  "hsl(38, 92%, 50%)",
  "hsl(0, 72%, 51%)",
  "hsl(142, 71%, 45%)",
  "hsl(210, 40%, 60%)",
];

const transactions = [
  { hash: "0x3f8a...c91d", type: "Fund Release", amount: "Ξ 45.00", date: "Feb 20, 2026", status: "Confirmed" },
  { hash: "0x7b2e...a4f0", type: "Vote Cast", amount: "—", date: "Feb 19, 2026", status: "Confirmed" },
  { hash: "0x1d5c...e7b3", type: "Issue Submitted", amount: "—", date: "Feb 18, 2026", status: "Confirmed" },
  { hash: "0x9a0f...b2d8", type: "Milestone Approved", amount: "Ξ 80.00", date: "Feb 17, 2026", status: "Confirmed" },
  { hash: "0x4e6d...f1a9", type: "Fund Release", amount: "Ξ 15.00", date: "Feb 16, 2026", status: "Confirmed" },
];

const TransparencyPanel = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
            <h2 className="font-display text-xl font-bold text-slate-900">Transparency & On-Chain Records</h2>
            <p className="text-slate-500 mt-1">Real-time financial data secured by the blockchain.</p>
        </div>
      </div>

      <BlockchainInfo />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-6 tracking-tight">Fund Allocation vs Released</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis 
                dataKey="name" 
                tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 500 }} 
                axisLine={false} 
                tickLine={false} 
                dy={10} 
              />
              <YAxis 
                tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 500 }} 
                axisLine={false} 
                tickLine={false} 
                tickFormatter={(value) => `Ξ${value}`}
              />
              <Tooltip
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  color: "#0f172a",
                  fontSize: "13px",
                  boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                  padding: "12px"
                }}
              />
              <Bar dataKey="allocated" name="Allocated" fill="#3b82f6" radius={[6, 6, 0, 0]} maxBarSize={40} />
              <Bar dataKey="released" name="Released" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
          <h3 className="text-lg font-bold text-slate-900 mb-6 tracking-tight">Allocation Breakdown</h3>
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <div className="w-full sm:w-1/2 h-[240px]">
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie 
                        data={pieData} 
                        cx="50%" 
                        cy="50%" 
                        innerRadius={60} 
                        outerRadius={80} 
                        paddingAngle={5} 
                        dataKey="value"
                        stroke="none"
                    >
                    {pieData.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i]} />
                    ))}
                    </Pie>
                    <Tooltip
                    contentStyle={{
                        backgroundColor: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                        color: "#0f172a",
                        fontSize: "13px",
                        boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                    }}
                    />
                </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="w-full sm:w-1/2 space-y-3">
              {pieData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between text-sm group cursor-default">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: PIE_COLORS[i] }} />
                    <span className="text-slate-600 font-medium group-hover:text-slate-900 transition-colors">{item.name}</span>
                  </div>
                  <span className="text-slate-900 font-bold font-mono">Ξ {item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden">
        <div className="p-6 md:p-8 border-b border-slate-50">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Recent On-Chain Transactions</h3>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/50 text-slate-500 font-semibold">
                <tr>
                <th className="py-4 px-6 md:px-8">Tx Hash</th>
                <th className="py-4 px-6">Type</th>
                <th className="py-4 px-6">Amount</th>
                <th className="py-4 px-6">Date</th>
                <th className="py-4 px-6 md:px-8 text-right">Status</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
                {transactions.map((tx) => (
                <tr key={tx.hash} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-6 md:px-8 font-mono text-xs">
                    <a href="#" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium group">
                        {tx.hash} 
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                    </td>
                    <td className="py-4 px-6 text-slate-900 font-medium">{tx.type}</td>
                    <td className="py-4 px-6 font-bold text-slate-900 tracking-tight">{tx.amount}</td>
                    <td className="py-4 px-6 text-slate-500">{tx.date}</td>
                    <td className="py-4 px-6 md:px-8 text-right">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100/50">
                        {tx.status}
                    </span>
                    </td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default TransparencyPanel;
