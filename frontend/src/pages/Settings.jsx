import { useState } from "react";

import {
  Settings as SettingsIcon,
  Bot,
  Database,
  Server,
  CheckCircle2,
  Save,
} from "lucide-react";

function Settings() {
  const [settings, setSettings] = useState({
    autoAnalysis: true,
    detailedAnswers: true,
    showRecommendations: true,
  });

  const [saved, setSaved] = useState(false);

  const handleToggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));

    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            <SettingsIcon size={27} />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Settings
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Configure your Enterprise Data Analyst Copilot
            </p>
          </div>

        </div>
      </div>

      {/* General Settings */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <SettingsIcon size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              General
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              General application preferences
            </p>
          </div>

        </div>

        <div className="divide-y divide-slate-100">

          <div className="flex items-center justify-between py-4">

            <div>
              <p className="text-sm font-medium text-slate-800">
                Application
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Enterprise Data Analyst Copilot
              </p>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              v1.0
            </span>

          </div>

          <div className="flex items-center justify-between py-4">

            <div>
              <p className="text-sm font-medium text-slate-800">
                Environment
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Current application environment
              </p>
            </div>

            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
              Development
            </span>

          </div>

        </div>
      </div>

      {/* AI Settings */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Bot size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              AI Analyst
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Configure AI analysis behavior
            </p>
          </div>

        </div>

        <div className="divide-y divide-slate-100">

          {/* Auto Analysis */}
          <div className="flex items-center justify-between gap-6 py-4">

            <div>
              <p className="text-sm font-medium text-slate-800">
                Automatic Analysis
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Allow the system to analyze business data automatically.
              </p>
            </div>

            <button
              onClick={() => handleToggle("autoAnalysis")}
              className={`relative h-6 w-11 rounded-full transition ${
                settings.autoAnalysis
                  ? "bg-slate-900"
                  : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  settings.autoAnalysis
                    ? "left-6"
                    : "left-1"
                }`}
              />
            </button>

          </div>

          {/* Detailed Answers */}
          <div className="flex items-center justify-between gap-6 py-4">

            <div>
              <p className="text-sm font-medium text-slate-800">
                Detailed AI Answers
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Provide more detailed explanations for analytical questions.
              </p>
            </div>

            <button
              onClick={() => handleToggle("detailedAnswers")}
              className={`relative h-6 w-11 rounded-full transition ${
                settings.detailedAnswers
                  ? "bg-slate-900"
                  : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  settings.detailedAnswers
                    ? "left-6"
                    : "left-1"
                }`}
              />
            </button>

          </div>

          {/* Recommendations */}
          <div className="flex items-center justify-between gap-6 py-4">

            <div>
              <p className="text-sm font-medium text-slate-800">
                Business Recommendations
              </p>

              <p className="mt-1 text-xs text-slate-500">
                Include recommendations when generating AI analysis.
              </p>
            </div>

            <button
              onClick={() => handleToggle("showRecommendations")}
              className={`relative h-6 w-11 rounded-full transition ${
                settings.showRecommendations
                  ? "bg-slate-900"
                  : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  settings.showRecommendations
                    ? "left-6"
                    : "left-1"
                }`}
              />
            </button>

          </div>

        </div>
      </div>

      {/* Data Settings */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6 flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Database size={20} />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Data & Analytics
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Current data processing configuration
            </p>
          </div>

        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Data Source
            </p>

            <p className="mt-2 font-medium text-slate-800">
              sales.csv
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Processing Engine
            </p>

            <p className="mt-2 font-medium text-slate-800">
              Pandas
            </p>
          </div>

        </div>
      </div>

      {/* Backend Status */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Server size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Backend Connection
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                FastAPI backend service
              </p>
            </div>

          </div>

          <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-600">
            <CheckCircle2 size={15} />
            Connected
          </div>

        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-4">

          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            API Endpoint
          </p>

          <p className="mt-2 font-mono text-sm text-slate-700">
            http://127.0.0.1:8000
          </p>

        </div>

      </div>

      {/* Save */}
      <div className="flex items-center justify-end gap-4">

        {saved && (
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-600">
            <CheckCircle2 size={17} />
            Settings saved
          </div>
        )}

        <button
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          <Save size={17} />
          Save Settings
        </button>

      </div>

    </div>
  );
}

export default Settings;