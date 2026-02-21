import { Wallet, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    localStorage.setItem("userAuth", "true");
    toast({ title: "Successfully Signed In", description: "Welcome back to Civic Pulse DAO!" });
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-8 w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-300">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center mx-auto shadow-lg shadow-blue-600/20 mb-6">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="font-display text-3xl font-bold text-slate-900 tracking-tight">Welcome Back</h1>
          <p className="text-slate-500">Sign in to continue to the dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input required type="email" placeholder="Email address" className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 h-12 rounded-xl focus:border-blue-500 focus:ring-blue-500 transition-all" />
          <Input required type="password" placeholder="Password" className="bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 h-12 rounded-xl focus:border-blue-500 focus:ring-blue-500 transition-all" />
          <Button type="submit" className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-none transition-all mt-2">
            Sign In securely
          </Button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
