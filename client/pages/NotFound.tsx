import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import { AlertTriangle, Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <div className="pt-20 min-h-[calc(100vh-80px)] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <AlertTriangle className="w-16 h-16 text-amber-600 mx-auto mb-6" />
          <h1 className="text-5xl font-black text-slate-900 mb-3">404</h1>
          <p className="text-xl text-slate-600 mb-2">ページが見つかりません</p>
          <p className="text-slate-500 mb-8">
            アクセスしようとしたページ「{location.pathname}」は存在しません。
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            <Home className="w-5 h-5" />
            ホームに戻る
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
