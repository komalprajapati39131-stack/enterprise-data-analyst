import { useEffect, useState } from "react";

import {
  getSummary,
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

function Dashboard() {
  // ==========================================
  // 1. STATE
  // ==========================================

  const [summary, setSummary] = useState(null);

  const [monthlyRevenue, setMonthlyRevenue] = useState([]);
  const [productRevenue, setProductRevenue] = useState([]);
  const [regionRevenue, setRegionRevenue] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ==========================================
  // 2. FORMAT REVENUE DATA
  // ==========================================

  const formatRevenueData = (data) => {
    if (!data) {
      return [];
    }

    // Case 1:
    // Backend returns:
    // {
    //   "labels": ["Laptop", "Phone", "Tablet"],
    //   "values": [6300000, 5700000, 2725000]
    // }

    if (data.labels && data.values) {
      return data.labels.map((label, index) => ({
        name: label,
        revenue: Number(data.values[index]) || 0,
      }));
    }

    // Case 2:
    // Backend returns:
    // {
    //   "Laptop": 6300000,
    //   "Phone": 5700000,
    //   "Tablet": 2725000
    // }

    return Object.entries(data).map(([name, revenue]) => ({
      name,
      revenue: Number(revenue) || 0,
    }));
  };

  // ==========================================
  // 3. LOAD DATA FROM BACKEND
  // ==========================================

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get summary

        const summaryData = await getSummary();

        // Get monthly revenue

        const monthlyData = await getMonthlyRevenue();

        // Get product revenue

        const productData = await getProductRevenue();

        // Get region revenue

        const regionData = await getRegionRevenue();

        // Save data in state

        setSummary(summaryData);

        setMonthlyRevenue(formatRevenueData(monthlyData));

        setProductRevenue(formatRevenueData(productData));

        setRegionRevenue(formatRevenueData(regionData));

        console.log("Summary:", summaryData);
        console.log("Monthly Revenue:", monthlyData);
        console.log("Product Revenue:", productData);
        console.log("Region Revenue:", regionData);
      } catch (error) {
        console.error("Dashboard API Error:", error);

        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  // ==========================================
  // 4. LOADING SCREEN
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-gray-600 text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // 5. ERROR SCREEN
  // ==========================================

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white border rounded-2xl p-8 text-center shadow-sm">
          <div className="text-4xl mb-4">⚠️</div>

          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Something went wrong
          </h2>

          <p className="text-red-500">{error}</p>
        </div>
      </div>
    );
  }

  // ==========================================
  // 6. SAFE SUMMARY VALUES
  // ==========================================

  const totalRevenue = Number(summary?.total_revenue ?? 0);

  const totalUnits = Number(summary?.total_units ?? 0);

  const totalRecords = Number(summary?.rows ?? 0);

  const totalColumns = Number(summary?.columns?.length ?? 0);

  // ==========================================
  // 7. FORMAT CURRENCY
  // ==========================================

  const formatCurrency = (value) => {
    return `₹${Number(value || 0).toLocaleString("en-IN")}`;
  };

  // ==========================================
  // 8. CUSTOM TOOLTIP
  // ==========================================

  const RevenueTooltip = ({ active, payload, label }) => {
    if (!active || !payload || !payload.length) {
      return null;
    }

    return (
      <div className="bg-white border rounded-xl shadow-lg p-3">
        <p className="font-semibold text-gray-900">{label}</p>

        <p className="text-purple-600 mt-1">
          Revenue: {formatCurrency(payload[0].value)}
        </p>
      </div>
    );
  };

  // ==========================================
  // 9. PIE COLORS
  // ==========================================

  const pieColors = [
    "#7c3aed",
    "#8b5cf6",
    "#a78bfa",
    "#c4b5fd",
    "#6d28d9",
    "#5b21b6",
  ];

  // ==========================================
  // 10. DASHBOARD UI
  // ==========================================

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* ======================================
          HEADER
      ====================================== */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Enterprise Data Analyst
        </h1>

        <p className="text-gray-500 mt-1">Business performance overview</p>
      </div>

      {/* ======================================
          KPI CARDS
      ====================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
        {/* Total Revenue */}

        <div className="bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Total Revenue</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-2">
            {formatCurrency(totalRevenue)}
          </h2>

          <p className="text-xs text-green-600 mt-2">
            Overall business revenue
          </p>
        </div>

        {/* Total Units */}

        <div className="bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Total Units</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-2">
            {totalUnits.toLocaleString("en-IN")}
          </h2>

          <p className="text-xs text-gray-500 mt-2">Units sold</p>
        </div>

        {/* Records */}

        <div className="bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Records</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-2">
            {totalRecords}
          </h2>

          <p className="text-xs text-gray-500 mt-2">Dataset records</p>
        </div>

        {/* Columns */}

        <div className="bg-white rounded-2xl border p-6 shadow-sm hover:shadow-md transition">
          <p className="text-gray-500 text-sm">Columns</p>

          <h2 className="text-2xl font-bold text-gray-900 mt-2">
            {totalColumns}
          </h2>

          <p className="text-xs text-gray-500 mt-2">Dataset attributes</p>
        </div>
      </div>

      {/* ======================================
          CHART GRID
      ====================================== */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* ====================================
            MONTHLY REVENUE
        ==================================== */}

        <div className="bg-white rounded-2xl border p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Monthly Revenue
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Revenue performance over time
            </p>
          </div>

          {monthlyRevenue.length > 0 ? (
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
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" tick={{ fontSize: 12 }} />

                <YAxis
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `₹${value / 100000}L`}
                />

                <Tooltip content={<RevenueTooltip />} />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#7c3aed"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                  }}
                  activeDot={{
                    r: 7,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[350px] flex items-center justify-center text-gray-400">
              No monthly revenue data available
            </div>
          )}
        </div>

        {/* ====================================
            PRODUCT REVENUE
        ==================================== */}

        <div className="bg-white rounded-2xl border p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Product Revenue
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Revenue generated by each product
            </p>
          </div>

          {productRevenue.length > 0 ? (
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
                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="name" />

                <YAxis tickFormatter={(value) => `₹${value / 100000}L`} />

                <Tooltip content={<RevenueTooltip />} />

                <Legend />

                <Bar
                  dataKey="revenue"
                  name="Revenue"
                  fill="#8b5cf6"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[350px] flex items-center justify-center text-gray-400">
              No product revenue data available
            </div>
          )}
        </div>
      </div>

      {/* ======================================
          REGIONAL REVENUE
      ====================================== */}

      <div className="bg-white rounded-2xl border p-6 shadow-sm mt-6">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Regional Revenue
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Revenue distribution across regions
          </p>
        </div>

        {regionRevenue.length > 0 ? (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={regionRevenue}
                dataKey="revenue"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={130}
                innerRadius={70}
                paddingAngle={3}
                label
              >
                {regionRevenue.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={pieColors[index % pieColors.length]}
                  />
                ))}
              </Pie>

              <Tooltip formatter={(value) => formatCurrency(value)} />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[400px] flex items-center justify-center text-gray-400">
            No regional revenue data available
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
