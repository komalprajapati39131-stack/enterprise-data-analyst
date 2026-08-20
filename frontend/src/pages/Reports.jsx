import { useEffect, useState } from "react";

import { getReport } from "../services/api";

import {
  FileText,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

function Reports() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReport = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getReport();

      setReport(data);
    } catch (err) {
      console.error("Report Error:", err);

      setError(
        "Unable to generate the business report. Please check whether the backend is running.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReport();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />

          <p className="text-sm font-medium text-slate-600">
            Generating report...
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Analyzing business insights
          </p>
        </div>
      </div>
    );
  }

 
  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-red-200 bg-red-50 p-6">
          <div className="flex items-start gap-3">
            <AlertCircle size={22} className="mt-0.5 shrink-0 text-red-500" />

            <div>
              <h2 className="font-semibold text-red-700">Report Error</h2>

              <p className="mt-1 text-sm leading-6 text-red-600">{error}</p>

              <button
                onClick={loadReport}
                className="mt-4 flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-medium text-red-700 shadow-sm ring-1 ring-red-200 transition hover:bg-red-50"
              >
                <RefreshCw size={15} />
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const insights = report?.insights ?? [];
  const aiReport = report?.ai_report ?? "";

  return (
    <div className="min-h-screen bg-slate-50 p-8">
     
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            <FileText size={27} />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Business Report
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              AI-generated analysis of your business data
            </p>
          </div>
        </div>

        <button
          onClick={loadReport}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw size={17} className={loading ? "animate-spin" : ""} />

          {loading ? "Generating..." : "Refresh Report"}
        </button>
      </div>

      
      <div className="rounded-2xl border border-violet-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Sparkles size={21} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Executive Summary
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              AI-generated business overview
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-violet-100 bg-gradient-to-br from-violet-50/70 to-slate-50 p-6">
          <p className="whitespace-pre-line text-sm leading-7 text-slate-700">
            {aiReport || "No report was generated."}
          </p>
        </div>
      </div>

      
      <div className="mt-8">
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-slate-900">Key Insights</h2>

          <p className="mt-1 text-sm text-slate-500">
            Important findings identified from the dataset
          </p>
        </div>

        {insights.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm text-slate-500">No insights available.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {insights.map((insight, index) => {
              const isWarning =
                insight.type === "warning" || insight.type === "alert";

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isWarning
                          ? "bg-amber-50 text-amber-600"
                          : "bg-emerald-50 text-emerald-600"
                      }`}
                    >
                      {isWarning ? (
                        <AlertTriangle size={20} />
                      ) : (
                        <CheckCircle2 size={20} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-semibold text-slate-900">
                          {insight.title || `Insight ${index + 1}`}
                        </h3>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide ${
                            isWarning
                              ? "bg-amber-50 text-amber-600"
                              : "bg-emerald-50 text-emerald-600"
                          }`}
                        >
                          {isWarning ? "Attention" : "Positive"}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {insight.description ||
                          insight.message ||
                          String(insight)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>


      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <TrendingUp size={20} />
          </div>

          <div>
            <h3 className="font-semibold text-slate-900">
              Report generated from current dataset
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Insights are based on the latest available business data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
