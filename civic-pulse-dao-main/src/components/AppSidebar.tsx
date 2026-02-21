import { useState, useEffect } from "react";
import { LayoutDashboard, FolderKanban, Send, AlertTriangle, Vote, User, Settings, LogIn, Shield, History, BarChart3 } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const mainItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Submit Issue", url: "/submit-issue", icon: Send },
  { title: "Active Issues", url: "/active-issues", icon: AlertTriangle },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Projects", url: "/projects", icon: FolderKanban },
  { title: "Transactions", url: "/transactions", icon: History },
  { title: "Settings", url: "/settings", icon: Settings },
];

const accountItems = [
  { title: "User Login", url: "/login", icon: LogIn },
  { title: "Account", url: "/account", icon: User },
  { title: "Settings", url: "/settings", icon: Settings },
];

const AppSidebar = () => {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const currentPath = location.pathname;
  const [userProfile, setUserProfile] = useState<{ name: string | null; image: string | null }>({ name: null, image: null });

  useEffect(() => {
    const updateProfile = () => {
      const name = localStorage.getItem("user-display-name");
      const image = localStorage.getItem("user-profile-image");
      setUserProfile({ name, image });
    };

    updateProfile();
    window.addEventListener("user-profile-updated", updateProfile);

    return () => {
      window.removeEventListener("user-profile-updated", updateProfile);
    };
  }, []);

  const renderItems = (items: typeof mainItems) =>
    items.map((item) => (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton asChild tooltip={item.title}>
          <NavLink
            to={item.url}
            end={item.url === "/"}
            className={cn(
              "flex items-center py-2.5 rounded-md text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200",
              collapsed ? "justify-center px-2" : "gap-3 px-3"
            )}
            activeClassName="bg-blue-600 text-white shadow-md hover:bg-blue-700 hover:text-white"
          >
            <item.icon className={cn("shrink-0", collapsed ? "w-5 h-5" : "w-4 h-4")} />
            {!collapsed && <span>{item.title}</span>}
          </NavLink>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ));

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200 bg-white shadow-sm">
      <div className={cn("flex items-center h-16 border-b border-slate-100", collapsed ? "justify-center p-2" : "justify-between p-4")}>
        {!collapsed && (
          <div className="flex items-center gap-3 animate-in fade-in duration-300">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center shrink-0 text-white shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-display text-lg font-bold text-gray-900">CivicDAO</span>
          </div>
        )}
        <SidebarTrigger className="text-gray-500 hover:text-gray-900" />
      </div>

      <SidebarContent className="px-2 mt-2">
        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-xs text-slate-400 font-semibold uppercase tracking-wider px-3 mb-2 mt-2">
              Navigation
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(mainItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          {!collapsed && (
            <SidebarGroupLabel className="text-xs text-slate-400 font-semibold uppercase tracking-wider px-3 mb-2 mt-4">
              Account
            </SidebarGroupLabel>
          )}
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(accountItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <div className="p-3 mt-auto border-t border-slate-100">
        {localStorage.getItem("userAuth") === "true" ? (
          <div 
            className={cn(
              "flex items-center cursor-pointer hover:bg-slate-50 rounded-lg transition-colors border border-transparent hover:border-slate-200",
              collapsed ? "justify-center py-2 px-0" : "gap-3 px-2 py-2"
            )}
            onClick={() => { localStorage.removeItem("userAuth"); window.location.reload(); }}
          >
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden shrink-0 text-blue-600">
              <User className="w-4 h-4" />
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">{userProfile.name || "Citizen"}</p>
                <p className="text-xs text-slate-500 truncate">View Profile</p>
              </div>
            )}
          </div>
        ) : (
          <NavLink 
            to="/login" 
            className={cn(
              "w-full flex items-center rounded-lg text-sm font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors",
              collapsed ? "justify-center p-2" : "justify-center gap-2 px-3 py-2.5"
            )}
          >
            <LogIn className="w-4 h-4" />
            {!collapsed && "Sign In"}
          </NavLink>
        )}
      </div>
    </Sidebar>
  );
};

export default AppSidebar;
