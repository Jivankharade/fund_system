import { useEffect, useState } from "react";
import { apiBase } from "@/lib/utils";
import { ExternalLink, Filter, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TransactionHistoryPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [transactions, setTransactions] = useState<Array<{ id: string; hash: string; type: string; amount: string; date: string; status: string; to: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const BASE_URL = apiBase();

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${BASE_URL}/api/transactions`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (Array.isArray(data)) {
          type ApiTx = { id: string | number; type?: string; refId?: number; amountEth?: number; timestamp: string };
          const items = (data as ApiTx[]).map((t) => ({
            id: String(t.id),
            hash: String(t.id),
            type: t.type || "Event",
            amount: t.amountEth && t.amountEth > 0 ? `Ξ ${t.amountEth.toFixed ? t.amountEth.toFixed(2) : t.amountEth}` : "—",
            date: new Date(t.timestamp).toLocaleString(),
            status: "Confirmed",
            to: t.refId ? `Ref #${t.refId}` : "",
          }));
          setTransactions(items);
        }
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Failed to load transactions";
        setError(msg);
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [BASE_URL]);

  const filteredTransactions = transactions.filter((tx) =>
    tx.hash.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tx.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Transaction History</h1>
          <p className="text-sm text-slate-500 mt-1">View all on-chain interactions and fund movements</p>
        </div>
        <div className="flex items-center gap-2">
            <Input
              placeholder="Search by hash or type..."
              className="h-10 w-[240px] bg-white border-slate-200 focus:border-blue-500 focus:ring-blue-500 text-slate-900 placeholder:text-slate-400 rounded-xl transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button variant="outline" size="sm" className="h-10 gap-2 border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 rounded-xl px-4">
                <Filter className="w-4 h-4" /> Filter
            </Button>
        </div>
      </div>

      {loading && <div className="text-slate-500">Loading transactions...</div>}
      {error && !loading && <div className="text-red-500">{error}</div>}

      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                <tr>
                <th className="py-4 px-6 font-semibold">Tx Hash</th>
                <th className="py-4 px-6 font-semibold">Type</th>
                <th className="py-4 px-6 font-semibold">To / Interaction</th>
                <th className="py-4 px-6 font-semibold">Amount</th>
                <th className="py-4 px-6 font-semibold">Date</th>
                <th className="py-4 px-6 font-semibold text-right">Status</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
                {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6">
                    <span className="flex items-center gap-2 text-blue-600 font-mono text-xs cursor-pointer hover:underline group">
                        {tx.hash} <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                    </td>
                    <td className="py-4 px-6 text-slate-900 font-medium">{tx.type}</td>
                    <td className="py-4 px-6 text-slate-500">{tx.to}</td>
                    <td className="py-4 px-6 font-bold text-slate-900">
                        {tx.amount !== "—" ? (
                            <span className={tx.type === "Treasury Deposit" ? "text-emerald-600 flex items-center gap-1" : "text-slate-900 flex items-center gap-1"}>
                                {tx.type === "Treasury Deposit" ? <ArrowDownLeft className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />}
                                {tx.amount}
                            </span>
                        ) : (
                            <span className="text-slate-400">—</span>
                        )}
                    </td>
                    <td className="py-4 px-6 text-slate-500">{tx.date}</td>
                    <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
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

export default TransactionHistoryPage;
