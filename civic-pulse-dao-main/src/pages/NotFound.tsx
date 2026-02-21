import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileQuestion } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <div className="bg-white border border-slate-100 shadow-sm rounded-2xl p-8 md:p-12 text-center max-w-md w-full animate-in fade-in zoom-in duration-300">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <FileQuestion className="w-10 h-10 text-slate-400" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2 tracking-tight">404</h1>
        <p className="text-lg text-slate-500 mb-8">Oops! The page you're looking for doesn't exist.</p>
        <a href="/">
          <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl h-11 px-6 shadow-none transition-all w-full sm:w-auto">
            <ArrowLeft className="w-4 h-4 mr-2" /> Return Home
          </Button>
        </a>
      </div>
    </div>
  );
};

export default NotFound;
