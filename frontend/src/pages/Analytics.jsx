import { useEffect, useState } from "react";

import {
  getAnalysis,
  getMonthlyRevenue,
  getProductRevenue,
  getRegionRevenue,
} from "../services/api";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

import {
  Database,
  Columns3,
  TrendingUp,
  BarChart3,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

function Analytics() {
  // ==========================================
  // STATE
  // ==========================================

  const [analysis, setAnalysis] = useState(null);

  const [monthlyRevenue, setMonthlyRevenue] = useState([]);
  const [productRevenue, setProductRevenue] = useState([]);
  const [regionRevenue, setRegionRevenue] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FORMAT REVENUE API DATA
  // Backend:
  //
  // {
  //   labels: [...],
  //   values: [...]
  // }
  //
  // Recharts needs:
  //
  // [
  //   { name: "...", revenue: 123 }
  // ]
  // ==========================================

  const formatRevenueData = (data) => {
    if (
      !data ||
      !Array.isArray(data.labels) ||
      !Array.isArray(data.values)
    ) {
      return [];
    }

    return data.labels.map((label, index) => ({
      name: String(label),
      revenue: Number(data.values[index] || 0),
    }));
  };

  // ==========================================
  // LOAD ALL ANALYTICS DATA
  // ==========================================

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        setLoading(true);
        setError("");

        const [
          analysisData,
          monthlyData,
          productData,
          regionData,
        ] = await Promise.all([
          getAnalysis(),
          getMonthlyRevenue(),
          getProductRevenue(),
          getRegionRevenue(),
        ]);

        console.log("Analysis:", analysisData);
        console.log("Monthly Revenue:", monthlyData);
        console.log("Product Revenue:", productData);
        console.log("Region Revenue:", regionData);

        // Store analysis data
        setAnalysis(analysisData);

        // Convert API data for Recharts
        setMonthlyRevenue(formatRevenueData(monthlyData));
        setProductRevenue(formatRevenueData(productData));
        setRegionRevenue(formatRevenueData(regionData));
      } catch (err) {
        console.error("Analytics API Error:", err);

        setError(
          "Unable to load analytics data. Please check whether the backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />

          <p className="text-sm font-medium text-slate-600">
            Loading analytics...
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Fetching business data
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 p-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-red-200 bg-red-50 p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 text-red-500" size={22} />

            <div>
              <h2 className="font-semibold text-red-700">
                Analytics Error
              </h2>

              <p className="mt-1 text-sm text-red-600">
                {error}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // BACKEND ANALYSIS DATA
  //
  // Exact backend response:
  //
  // rows
  // columns
  // column_names
  // missing_values
  // numeric_columns
  // categorical_columns
  // statistics
  // ==========================================

  const rows = analysis?.rows ?? 0;

  const totalColumns = analysis?.columns ?? 0;

  const columnNames = analysis?.column_names ?? [];

  const numericColumns = analysis?.numeric_columns ?? [];

  const categoricalColumns =
    analysis?.categorical_columns ?? [];

  const missingValues = analysis?.missing_values ?? {};

  const statistics = analysis?.statistics ?? {};

  // ==========================================
  // MISSING VALUE CHECK
  // ==========================================

  const missingEntries = Object.entries(missingValues);

  const totalMissingValues = missingEntries.reduce(
    (total, [, value]) => total + Number(value || 0),
    0
  );

  // ==========================================
  // CURRENCY FORMATTER
  // ==========================================

  const formatCurrency = (value) => {
    return `₹${Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    })}`;
  };

  // ==========================================
  // PIE COLORS
  // ==========================================

  const pieColors = [
    "#7c3aed",
    "#2563eb",
    "#059669",
    "#f59e0b",
    "#ef4444",
  ];

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen bg-slate-50 p-8">

      {/* ======================================
          HEADER
      ====================================== */}

      <div className="mb-8">
        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
            <TrendingUp size={27} />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Analytics
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Detailed analysis of your business data
            </p>
          </div>

        </div>
      </div>


      {/* ======================================
          KPI CARDS
      ====================================== */}

      <div className="mb-7 grid grid-cols-1 gap-5 md:grid-cols-3">

        {/* RECORDS */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Total Records
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {rows}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Dataset rows
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Database size={22} />
            </div>

          </div>

        </div>


        {/* COLUMNS */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Dataset Columns
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {totalColumns}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Features in dataset
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Columns3 size={22} />
            </div>

          </div>

        </div>


        {/* NUMERIC */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-slate-500">
                Numeric Columns
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {numericColumns.length}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Numeric features
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <BarChart3 size={22} />
            </div>

          </div>

        </div>

      </div>


      {/* ======================================
          REVENUE CHARTS
      ====================================== */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">


        {/* ====================================
            MONTHLY REVENUE
        ==================================== */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-slate-900">
              Monthly Revenue Trend
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Revenue performance over time
            </p>
          </div>

          <ResponsiveContainer width="100%" height={350}>

            <LineChart
              data={monthlyRevenue}
              margin={{
                top: 10,
                right: 20,
                left: 10,
                bottom: 10,
              }}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="name"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                tick={{ fontSize: 12 }}
                tickFormatter={(value) =>
                  `₹${(value / 100000).toFixed(0)}L`
                }
              />

              <Tooltip
                formatter={(value) => [
                  formatCurrency(value),
                  "Revenue",
                ]}
              />

              <Legend />

              <Line
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#7c3aed"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>


        {/* ====================================
            PRODUCT REVENUE
        ==================================== */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-slate-900">
              Product Performance
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Revenue generated by each product
            </p>
          </div>

          <ResponsiveContainer width="100%" height={350}>

            <BarChart
              data={productRevenue}
              margin={{
                top: 10,
                right: 20,
                left: 10,
                bottom: 10,
              }}
            >

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis
                dataKey="name"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                tick={{ fontSize: 12 }}
                tickFormatter={(value) =>
                  `₹${(value / 100000).toFixed(0)}L`
                }
              />

              <Tooltip
                formatter={(value) => [
                  formatCurrency(value),
                  "Revenue",
                ]}
              />

              <Legend />

              <Bar
                dataKey="revenue"
                name="Revenue"
                fill="#8b5cf6"
                radius={[8, 8, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>


      {/* ======================================
          REGION REVENUE
      ====================================== */}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-5">
          <h2 className="text-xl font-semibold text-slate-900">
            Regional Revenue
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Revenue distribution across regions
          </p>
        </div>

        <ResponsiveContainer width="100%" height={380}>

          <PieChart>

            <Pie
              data={regionRevenue}
              dataKey="revenue"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={130}
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
            >

              {regionRevenue.map((entry, index) => (
                <Cell
                  key={`region-${index}`}
                  fill={pieColors[index % pieColors.length]}
                />
              ))}

            </Pie>

            <Tooltip
              formatter={(value) => [
                formatCurrency(value),
                "Revenue",
              ]}
            />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>


      {/* ======================================
          DATASET STRUCTURE
      ====================================== */}

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">


        {/* NUMERIC COLUMNS */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">

            <h2 className="text-lg font-semibold text-slate-900">
              Numeric Columns
            </h2>

            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-600">
              {numericColumns.length}
            </span>

          </div>

          <div className="mt-5 flex flex-wrap gap-2">

            {numericColumns.map((column) => (

              <span
                key={column}
                className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700"
              >
                {column}
              </span>

            ))}

          </div>

        </div>


        {/* CATEGORICAL COLUMNS */}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div className="flex items-center justify-between">

            <h2 className="text-lg font-semibold text-slate-900">
              Categorical Columns
            </h2>

            <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-600">
              {categoricalColumns.length}
            </span>

          </div>

          <div className="mt-5 flex flex-wrap gap-2">

            {categoricalColumns.map((column) => (

              <span
                key={column}
                className="rounded-lg bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700"
              >
                {column}
              </span>

            ))}

          </div>

        </div>

      </div>


      {/* ======================================
          DATA QUALITY
      ====================================== */}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="flex items-center gap-3">

          {totalMissingValues === 0 ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={21} />
            </div>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <AlertCircle size={21} />
            </div>
          )}

          <div>

            <h2 className="font-semibold text-slate-900">
              Data Quality
            </h2>

            {totalMissingValues === 0 ? (
              <p className="mt-1 text-sm text-emerald-600">
                No missing values detected in the dataset.
              </p>
            ) : (
              <p className="mt-1 text-sm text-amber-600">
                {totalMissingValues} missing values detected.
              </p>
            )}

          </div>

        </div>

      </div>


      {/* ======================================
          COLUMN LIST
      ====================================== */}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <h2 className="text-lg font-semibold text-slate-900">
          Dataset Columns
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Columns available in the dataset
        </p>

        <div className="mt-5 flex flex-wrap gap-2">

          {columnNames.map((column) => (

            <span
              key={column}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
            >
              {column}
            </span>

          ))}

        </div>

      </div>


      {/* ======================================
          STATISTICS
      ====================================== */}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6">

          <h2 className="text-xl font-semibold text-slate-900">
            Statistical Summary
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Descriptive statistics for numeric columns
          </p>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[700px] border-collapse text-left">

            <thead>

              <tr className="border-b border-slate-200">

                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Metric
                </th>

                {numericColumns.map((column) => (

                  <th
                    key={column}
                    className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500"
                  >
                    {column}
                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {[
                "count",
                "mean",
                "std",
                "min",
                "25%",
                "50%",
                "75%",
                "max",
              ].map((metric) => (

                <tr
                  key={metric}
                  className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                >

                  <td className="px-4 py-3 text-sm font-medium text-slate-700">
                    {metric}
                  </td>

                  {numericColumns.map((column) => {

                    const value =
                      statistics?.[column]?.[metric];

                    return (
                      <td
                        key={`${column}-${metric}`}
                        className="px-4 py-3 text-sm text-slate-600"
                      >
                        {value !== undefined
                          ? Number(value).toLocaleString(
                              "en-IN",
                              {
                                maximumFractionDigits: 2,
                              }
                            )
                          : "—"}
                      </td>
                    );

                  })}

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Analytics;