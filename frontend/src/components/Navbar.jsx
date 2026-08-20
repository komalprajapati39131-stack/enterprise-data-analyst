import { Search, Bell, Sparkles, ChevronDown } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const pageNames = {
    "/dashboard": "Dashboard",
    "/analytics": "Analytics",
    "/ai-analyst": "AI Analyst",
    "/reports": "Reports",
    "/data-source": "Data Source",
    "/settings": "Settings",
  };

  const currentPage = pageNames[location.pathname] || "Dashboard";

  return (
    <header className="fixed left-64 right-0 top-0 z-40 h-20 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="flex h-full items-center justify-between px-8">

        {/* LEFT */}
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Enterprise Data Analyst
          </p>

          <h2 className="mt-0.5 text-lg font-semibold text-slate-900">
            {currentPage}
          </h2>
        </div>

        {/* CENTER SEARCH */}
        <div className="hidden lg:block">
          <div className="relative w-80">
            <Search
              size={17}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search data, insights..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-slate-400 focus:bg-white focus:ring-4 focus:ring-slate-100"
            />

            <span className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 xl:block">
              Ctrl K
            </span>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">

          {/* AI Analyst */}
          <button
            type="button"
            onClick={() => navigate("/ai-analyst")}
            className="hidden items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-slate-800 hover:shadow-md md:flex"
          >
            <Sparkles size={16} />
            AI Analyst
          </button>

          {/* Notification */}
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
          >
            <Bell size={18} />

            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          {/* Divider */}
          <div className="hidden h-8 w-px bg-slate-200 sm:block" />

          {/* Profile */}
          <button
            type="button"
            className="flex items-center gap-2 rounded-xl px-2 py-1.5 transition hover:bg-slate-50"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-sm font-semibold text-white shadow-sm">
              K
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-slate-800">
                Komal
              </p>

              <p className="text-[11px] text-slate-400">
                Analyst
              </p>
            </div>

            <ChevronDown
              size={15}
              className="hidden text-slate-400 sm:block"
            />
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;