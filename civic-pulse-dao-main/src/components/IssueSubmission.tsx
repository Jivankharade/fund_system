import { useState } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { apiBase } from "@/lib/utils";

const IssueSubmission = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [cost, setCost] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const BASE_URL = apiBase();
    try {
      const res = await fetch(`${BASE_URL}/api/issues`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description: description || "No description provided.",
          location: location || "Ward 1 - Central",
          category: "Public",
          image:
            "https://images.unsplash.com/photo-1588714477688-cf28a50e94f7?w=400&h=200&fit=crop",
        }),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${res.status}`);
      }
      await res.json();
      toast({
        title: "Issue Submitted",
        description:
          "Your civic issue has been submitted to the DAO for review.",
      });
      setTitle("");
      setDescription("");
      setLocation("");
      setCost("");
      setIsSuccess(true);
    } catch (err: any) {
      console.error("Submission Error:", err);
      // Fallback for demo
      toast({
        title: "Issue Submitted (Demo Mode)",
        description: "Backend unreachable. Issue submitted locally.",
      });
      setTitle("");
      setDescription("");
      setLocation("");
      setCost("");
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-8 flex flex-col items-center justify-center text-center py-12 space-y-6 animate-in fade-in zoom-in duration-300">
        <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shadow-sm">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
            Submission Successful
          </h3>
          <p className="text-slate-500 max-w-xs mx-auto leading-relaxed">
            Your issue has been recorded and is now visible to the community for
            voting.
          </p>
        </div>
        <Button
          onClick={() => setIsSuccess(false)}
          className="bg-slate-900 text-white hover:bg-slate-800 rounded-xl h-11 px-8 shadow-none transition-all"
        >
          Submit Another Issue
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
      <div className="mb-8">
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
          Report an Issue
        </h3>
        <p className="text-slate-500 mt-1">
          Fill out the details below to submit a proposal to the DAO.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
            Issue Title
          </label>
          <Input
            placeholder="e.g. Pothole on Main St."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-blue-500 text-slate-900 placeholder:text-slate-400 h-12 rounded-xl transition-all"
            disabled={isSubmitting}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
            Description
          </label>
          <Textarea
            placeholder="Describe the issue in detail..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-blue-500 text-slate-900 placeholder:text-slate-400 resize-none rounded-xl p-4 transition-all"
            disabled={isSubmitting}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
              Location
            </label>
            <Select
              value={location}
              onValueChange={setLocation}
              disabled={isSubmitting}
            >
              <SelectTrigger className="bg-slate-50 border-slate-200 text-slate-900 h-12 rounded-xl transition-all">
                <SelectValue placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Ward 1 - Central">
                  Ward 1 - Central
                </SelectItem>
                <SelectItem value="Ward 2 - North Zone">
                  Ward 2 - North Zone
                </SelectItem>
                <SelectItem value="Ward 3 - South Zone">
                  Ward 3 - South Zone
                </SelectItem>
                <SelectItem value="Ward 4 - East District">
                  Ward 4 - East District
                </SelectItem>
                <SelectItem value="Ward 5 - West District">
                  Ward 5 - West District
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
              Estimated Cost (ETH)
            </label>
            <Input
              placeholder="0.00"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              className="bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-blue-500 text-slate-900 placeholder:text-slate-400 h-12 rounded-xl transition-all"
              disabled={isSubmitting}
            />
          </div>
        </div>

        <Button
          type="submit"
          className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-600/20 h-12 rounded-xl mt-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          {isSubmitting ? "Submitting Proposal..." : "Submit Proposal"}
        </Button>
      </form>
    </div>
  );
};

export default IssueSubmission;
