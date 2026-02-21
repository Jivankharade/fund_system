import { useState, useEffect } from "react";
import {
  Wallet,
  User,
  Shield,
  Bell,
  Vote,
  FileText,
  Coins,
  CheckCircle2,
  Moon,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const activities = [
  {
    id: 1,
    user: "0x7a3B...f9D2",
    action: "voted on",
    target: "Main Road Pothole Repair",
    time: "2h ago",
    icon: Vote,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    id: 2,
    user: "0x8b2C...e1A4",
    action: "submitted issue",
    target: "Streetlight Malfunction",
    time: "5h ago",
    icon: FileText,
    color: "text-amber-600",
    bg: "bg-amber-100",
  },
  {
    id: 3,
    user: "GovDAO Treasury",
    action: "released funds",
    target: "Water Pipeline Project",
    time: "1d ago",
    icon: Coins,
    color: "text-emerald-600",
    bg: "bg-emerald-100",
  },
  {
    id: 5,
    user: "GovDAO Admin",
    action: "approved milestone",
    target: "School Building Repair",
    time: "2d ago",
    icon: CheckCircle2,
    color: "text-indigo-600",
    bg: "bg-indigo-100",
  },
];

const Navbar = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isGov, setIsGov] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkRole = () => {
      setIsGov(localStorage.getItem("user-role") === "government");
    };
    checkRole();

    const theme = localStorage.getItem("theme");
    const isDarkTheme =
      theme === "dark" ||
      (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setIsDark(isDarkTheme);
    document.documentElement.classList.toggle("dark", isDarkTheme);

    window.addEventListener("user-role-updated", checkRole);
    return () => window.removeEventListener("user-role-updated", checkRole);
  }, []);

  const handleConnect = () => {
    setIsConnected(!isConnected);
    toast({
      title: isConnected ? "Wallet Disconnected" : "Wallet Connected",
      description: isConnected
        ? "Disconnected from session"
        : "Connected to mock wallet 0x7a3B...f9D2",
    });
  };

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle("dark", newTheme);
    localStorage.setItem("theme", newTheme ? "dark" : "light");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-6 py-3 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <Shield className="w-5 h-5" />
          </div>
          <span className="font-display text-xl font-bold text-slate-900 dark:text-slate-100">
            Civic Pulse
          </span>
          <span
            className={`hidden md:inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ml-2 ${
              isGov
                ? "bg-blue-100 text-blue-700 border-blue-200"
                : "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
            }`}
          >
            {isGov ? "Government View" : "Citizen View"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isConnected ? (
            <Button
              variant="outline"
              className="gap-2 rounded-full border-slate-200 hover:bg-slate-50 text-slate-700 h-9"
              onClick={handleConnect}
            >
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="hidden sm:inline font-mono text-xs">
                0x7a3B...f9D2
              </span>
            </Button>
          ) : (
            <Button
              variant="outline"
              className="gap-2 rounded-full border-slate-200 hover:bg-slate-50 text-slate-700 h-9"
              onClick={handleConnect}
            >
              <Wallet className="w-4 h-4" />
              <span className="hidden sm:inline">Connect Wallet</span>
            </Button>
          )}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors text-slate-500 dark:text-slate-400"
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center transition-colors text-slate-500 relative outline-none">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-80 bg-white border-slate-100 shadow-lg rounded-xl p-0 mt-2"
            >
              <DropdownMenuLabel className="px-4 py-3 border-b border-slate-100 text-slate-900 font-bold text-sm">
                Notifications
              </DropdownMenuLabel>
              <div className="max-h-[320px] overflow-y-auto">
                {activities.map((activity) => (
                  <DropdownMenuItem
                    key={activity.id}
                    className="px-4 py-3 cursor-pointer hover:bg-slate-50 focus:bg-slate-50 border-b border-slate-50 last:border-0 outline-none"
                  >
                    <div className="flex gap-3 items-start">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${activity.bg} ${activity.color}`}
                      >
                        <activity.icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-xs text-slate-900 leading-snug">
                          <span className="font-semibold">{activity.user}</span>{" "}
                          {activity.action}{" "}
                          <span className="font-medium text-slate-700">
                            "{activity.target}"
                          </span>
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
              <DropdownMenuSeparator className="m-0 bg-slate-100" />
              <div className="p-2 text-center">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50 h-8 rounded-lg"
                >
                  View All Activity
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
          <button className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors border border-slate-200">
            <User className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
