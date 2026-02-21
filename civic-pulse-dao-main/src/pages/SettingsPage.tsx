import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/hooks/use-toast";
import { RotateCcw, Trash2, Moon, Sun, Shield, User } from "lucide-react";

const SettingsPage = () => {
  const [isDark, setIsDark] = useState(false);
  const [isGov, setIsGov] = useState(false);

  useEffect(() => {
    const theme = localStorage.getItem("theme");
    const isDarkTheme = theme === "dark" || (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDark(isDarkTheme);
    document.documentElement.classList.toggle("dark", isDarkTheme);

    const role = localStorage.getItem("user-role");
    setIsGov(role === "government");
  }, []);

  const toggleTheme = (checked: boolean) => {
    setIsDark(checked);
    document.documentElement.classList.toggle("dark", checked);
    localStorage.setItem("theme", checked ? "dark" : "light");
  };

  const toggleRole = (checked: boolean) => {
    setIsGov(checked);
    localStorage.setItem("user-role", checked ? "government" : "citizen");
    window.dispatchEvent(new Event("user-role-updated"));
    toast({
      title: checked ? "Government View Enabled" : "Citizen View Enabled",
      description: `Dashboard switched to ${checked ? "Government" : "Citizen"} mode.`,
    });
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all data? This will clear all local storage and restore default values.")) {
      localStorage.clear();
      toast({
        title: "System Reset",
        description: "All data has been cleared. Reloading application...",
      });
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">Manage your account and application preferences</p>
      </div>

      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-lg">
              {isGov ? <Shield className="w-5 h-5 text-blue-600" /> : <User className="w-5 h-5 text-slate-500" />}
              Government View
            </h3>
            <p className="text-sm text-slate-500">
              Enable admin controls and fund allocation tools
            </p>
          </div>
          <Switch checked={isGov} onCheckedChange={toggleRole} />
        </div>
      </div>

      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-lg">
              {isDark ? <Moon className="w-5 h-5 text-slate-700" /> : <Sun className="w-5 h-5 text-amber-500" />}
              Appearance
            </h3>
            <p className="text-sm text-slate-500">
              Switch between light and dark mode themes
            </p>
          </div>
          <Switch checked={isDark} onCheckedChange={toggleTheme} />
        </div>
      </div>

      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-lg">
              <Trash2 className="w-5 h-5 text-red-500" />
              Reset Application Data
            </h3>
            <p className="text-sm text-slate-500 max-w-md leading-relaxed">
              This will clear all locally stored data including submitted issues, votes, and user preferences. The application will revert to its default state.
            </p>
          </div>
          <Button variant="destructive" onClick={handleReset} className="gap-2 bg-red-600 hover:bg-red-700 shadow-sm rounded-xl h-10 px-4">
            <RotateCcw className="w-4 h-4" />
            Reset Data
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;