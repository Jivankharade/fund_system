import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { apiBase } from "@/lib/utils";

interface AllocateFundsModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectTitle: string;
  projectId?: number | string;
}

const AllocateFundsModal = ({
  isOpen,
  onClose,
  projectTitle,
  projectId,
}: AllocateFundsModalProps) => {
  const [amount, setAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleAllocate = async () => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid positive ETH amount.",
        variant: "destructive",
      });
      return;
    }

    if (!projectId) {
      toast({
        title: "Error",
        description: "Project ID is missing.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`${apiBase()}/api/allocations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, amount: Number(amount) }),
      });

      if (!res.ok) throw new Error("Failed to allocate funds");

      toast({
        title: "Funds Allocated",
        description: `Successfully allocated ${amount} ETH to ${projectTitle}.`,
      });
      setAmount("");
      onClose();
    } catch (error) {
      toast({
        title: "Allocation Failed",
        description: "Could not allocate funds. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-white">
        <DialogHeader>
          <DialogTitle className="text-slate-900">Allocate Funds</DialogTitle>
          <DialogDescription className="text-slate-500">
            Transfer funds from the treasury to this project's smart contract.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <label
              htmlFor="amount"
              className="text-xs font-bold text-slate-500 uppercase tracking-wider"
            >
              Amount (ETH)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-500 text-sm font-medium">
                Ξ
              </span>
              <Input
                id="amount"
                placeholder="0.00"
                className="pl-7 bg-slate-50 border-slate-200 focus:border-blue-500 focus:ring-blue-500 text-slate-900"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="border-slate-200 text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Button>
          <Button
            onClick={handleAllocate}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Confirm Allocation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AllocateFundsModal;
