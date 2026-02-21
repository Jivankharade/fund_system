import { useState, useEffect } from "react";
import { User, Mail, MapPin, Shield, Wallet, Edit, Camera, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { apiBase } from "@/lib/utils";

const AccountPage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Citizen User",
    email: "citizen@example.com",
    location: "Ward 1 - Central",
    role: "Citizen",
    wallet: "0x7a3B...f9D2",
    joined: "September 2023"
  });

  const [myVotes, setMyVotes] = useState<any[]>([]);
  const [loadingVotes, setLoadingVotes] = useState(true);

  useEffect(() => {
    const storedName = localStorage.getItem("user-display-name");
    if (storedName) {
      setProfile(prev => ({ ...prev, name: storedName }));
    }

    const loadVotes = async () => {
      const savedVotes = localStorage.getItem("votedIssues");
      let votedIds: number[] = [];
      if (savedVotes) {
        try { votedIds = JSON.parse(savedVotes); } catch (e) { }
      }

      if (votedIds.length === 0) {
        setMyVotes([]);
        setLoadingVotes(false);
        return;
      }

      try {
        const res = await fetch(`${apiBase()}/api/issues`);
        if (!res.ok) throw new Error("Failed to fetch issues");
        const data = await res.json();
        if (Array.isArray(data)) {
            const votedIssues = data.filter((issue: any) => votedIds.includes(issue.id));
            setMyVotes(votedIssues);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoadingVotes(false);
      }
    };
    loadVotes();
  }, []);

  const handleSave = () => {
    localStorage.setItem("user-display-name", profile.name);
    setIsEditing(false);
    window.dispatchEvent(new Event("user-profile-updated"));
    toast({ title: "Profile Updated", description: "Your account details have been saved." });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900">Account Settings</h1>
        <p className="text-slate-500 mt-1">Manage your profile and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="md:col-span-1">
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 flex flex-col items-center text-center h-full">
            <div className="relative mb-4">
                <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
                    <User className="w-10 h-10 text-slate-400" />
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white border-2 border-white shadow-sm hover:bg-blue-700 transition-colors">
                    <Camera className="w-4 h-4" />
                </button>
            </div>
            
            <h2 className="text-xl font-bold text-slate-900">{profile.name}</h2>
            <p className="text-sm text-slate-500 mb-6">{profile.role}</p>
            
            <div className="w-full space-y-3 mt-auto">
               <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl text-sm border border-slate-100">
                  <span className="text-slate-500 font-medium">Status</span>
                  <span className="font-bold text-emerald-600 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Active
                  </span>
               </div>
               <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl text-sm border border-slate-100">
                  <span className="text-slate-500 font-medium">Joined</span>
                  <span className="font-bold text-slate-900">{profile.joined}</span>
               </div>
            </div>
          </div>
        </div>

        {/* Details Form */}
        <div className="md:col-span-2">
          <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Personal Information</h3>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className={isEditing ? "text-blue-600 hover:text-blue-700 hover:bg-blue-50 font-medium" : "text-slate-500 hover:text-slate-900"}
              >
                {isEditing ? "Save Changes" : <><Edit className="w-4 h-4 mr-2" /> Edit Profile</>}
              </Button>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <Input 
                    value={profile.name} 
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                    disabled={!isEditing}
                    className="pl-10 bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 focus:ring-blue-500 focus:bg-white transition-all h-11 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                  <Input 
                    value={profile.email} 
                    disabled={true}
                    className="pl-10 bg-slate-50 border-slate-200 text-slate-500 h-11 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input 
                      value={profile.location} 
                      disabled={!isEditing}
                      className="pl-10 bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-500 focus:ring-blue-500 focus:bg-white transition-all h-11 rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Role</label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input 
                      value={profile.role} 
                      disabled={true}
                      className="pl-10 bg-slate-50 border-slate-200 text-slate-500 h-11 rounded-xl"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-2">
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 block ml-1">Connected Wallet</label>
                 <div className="flex items-center gap-4 p-4 bg-blue-50/50 border border-blue-100 rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                       <Wallet className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                       <p className="text-sm font-bold text-slate-900 font-mono truncate">{profile.wallet}</p>
                       <p className="text-xs text-slate-500 font-medium">Ethereum Mainnet • Connected</p>
                    </div>
                    <Button variant="ghost" size="sm" className="ml-auto text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                       Disconnect
                    </Button>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-6 md:p-8">
        <h3 className="text-lg font-bold text-slate-900 mb-6">My Voting History</h3>
        
        {loadingVotes ? (
          <div className="text-slate-500 text-sm">Loading voting history...</div>
        ) : myVotes.length === 0 ? (
          <div className="text-slate-500 text-sm italic">You haven't voted on any issues yet.</div>
        ) : (
          <div className="space-y-4">
            {myVotes.map((issue) => (
              <div key={issue.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                    <ThumbsUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{issue.title}</h4>
                    <p className="text-xs text-slate-500">{issue.category} • {issue.location}</p>
                  </div>
                </div>
                <div className="text-right">
                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                      {issue.status || "Active"}
                   </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountPage;