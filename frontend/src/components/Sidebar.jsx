import {
  LayoutDashboard,
  BarChart3,
  Bot,
  FileText,
  Database,
  Settings,
  ChevronRight,
  Activity,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    {
      icon: <LayoutDashboard size={18} />,
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      icon: <BarChart3 size={18} />,
      label: "Analytics",
      path: "/analytics",
    },
    {
      icon: <Bot size={18} />,
      label: "AI Analyst",
      path: "/ai-analyst",
    },
    {
      icon: <FileText size={18} />,
      label: "Reports",
      path: "/reports",
    },
  ];

  const bottomItems = [
    {
      icon: <Database size={18} />,
      label: "Data Source",
      path: "/data-source",
    },
    {
      icon: <Settings size={18} />,
      label: "Settings",
      path: "/settings",
    },
  ];

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white">

      {/* ================================
          BRAND
      ================================= */}

      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-5">

        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-lg shadow-slate-900/10">
          <Activity size={21} strokeWidth={2.5} />
        </div>

        <div>
          <h1 className="text-sm font-bold tracking-tight text-slate-900">
            Enterprise
          </h1>

          <p className="text-xs font-medium text-slate-400">
            Data Analyst
          </p>
        </div>
      </div>

      {/* ================================
          WORKSPACE
      ================================= */}

      <div className="px-5 pt-6">

        <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
          Workspace
        </p>

        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavItem
              key={item.path}
              icon={item.icon}
              label={item.label}
              active={location.pathname === item.path}
              onClick={() => navigate(item.path)}
            />
          ))}
        </nav>
      </div>

      {/* ================================
          SYSTEM
      ================================= */}

      <div className="mt-6 px-5">

        <div className="mb-3 border-t border-slate-100" />

        <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
          System
        </p>

        <nav className="space-y-1.5">
          {bottomItems.map((item) => (
            <NavItem
              key={item.path}
              icon={item.icon}
              label={item.label}
              active={location.pathname === item.path}
              onClick={() => navigate(item.path)}
            />
          ))}
        </nav>
      </div>

      {/* ================================
          DATA SOURCE STATUS
      ================================= */}

      <div className="mt-auto px-4 pb-5">

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs font-semibold text-slate-800">
                Data Source
              </p>

              <p className="mt-1 text-[11px] text-slate-400">
                Primary dataset
              </p>
            </div>

            <Database
              size={17}
              className="text-slate-400"
            />
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl bg-white px-3 py-2.5 ring-1 ring-slate-100">

            <div className="flex items-center gap-2">

              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>

              <span className="text-xs font-semibold text-emerald-600">
                Connected
              </span>
            </div>

            <span className="text-[11px] font-medium text-slate-400">
              sales.csv
            </span>

          </div>

        </div>

        <p className="mt-4 text-center text-[10px] text-slate-400">
          Enterprise Data Analyst v1.0
        </p>

      </div>
    </aside>
  );
}

/* =========================================
   NAV ITEM
========================================= */

function NavItem({
  icon,
  label,
  active,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        group flex w-full items-center gap-3
        rounded-xl px-3.5 py-3
        text-sm font-medium
        transition-all duration-200

        ${
          active
            ? "bg-slate-900 text-white shadow-md shadow-slate-900/10"
            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
        }
      `}
    >

      <span
        className={`
          flex h-8 w-8 items-center justify-center rounded-lg
          transition-all duration-200

          ${
            active
              ? "bg-white/10 text-white"
              : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-slate-900"
          }
        `}
      >
        {icon}
      </span>

      <span className="flex-1 text-left">
        {label}
      </span>

      {active && (
        <ChevronRight
          size={15}
          className="text-slate-300"
        />
      )}

    </button>
  );
}

export default Sidebar;