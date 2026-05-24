import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  XAxis,
  Tooltip,
} from "recharts";
import DashboardLayout from "../../components/layout/DashboardLayout";

function Dashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  /* ---------------- REAL-TIME LOAD ---------------- */
  useEffect(() => {
    const loadData = () => {
      const storedProducts = localStorage.getItem("saas-products");
      const storedOrders = localStorage.getItem("saas-orders");

      setProducts(storedProducts ? JSON.parse(storedProducts) : []);
      setOrders(storedOrders ? JSON.parse(storedOrders) : []);
    };

    loadData();

    window.addEventListener("storage", loadData);
    return () => window.removeEventListener("storage", loadData);
  }, []);

  /* ---------------- SETTINGS ---------------- */
  const currency = localStorage.getItem("currency") || "INR";
  const symbols = { INR: "₹", USD: "$", EUR: "€" };

  /* ---------------- CALCULATIONS ---------------- */
  const totalProducts = products.length;
  const totalOrders = orders.length;

  const pendingOrders = orders.filter(o => o.status === "Pending").length;
  const completedOrders = orders.filter(o => o.status === "Completed").length;

  const revenue = orders
    .filter(o => o.status === "Completed")
    .reduce((sum, o) => sum + Number(o.amount || 0), 0);

  const approvalRate =
    totalOrders > 0
      ? ((completedOrders / totalOrders) * 100).toFixed(1)
      : 0;

  const lowStock = products.filter(p => (p.quantity || 0) < 5);

  /* ---------------- CHART DATA ---------------- */
  const chartData = [
    { name: "Pending", value: pendingOrders },
    { name: "Completed", value: completedOrders },
  ];

  const COLORS = ["#facc15", "#22c55e"];

  return (
    <DashboardLayout>

      {/* HEADER */}
      <h2 className="text-2xl font-bold mb-8 text-[#33425b]">
        Dashboard Overview
      </h2>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <KpiCard title="Products" value={totalProducts} />
        <KpiCard title="All Orders" value={totalOrders} />
        <KpiCard title="Pending Orders" value={pendingOrders} />
        <KpiCard
          title="Completed Orders"
          value={completedOrders}
          growth={approvalRate}
        />

      </div>

      {/* 📊 GRAPHS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

        {/* BAR CHART */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="font-semibold mb-4">Orders Overview</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <Tooltip />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#33425b" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="font-semibold mb-4">Order Distribution</h3>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                outerRadius={90}
                innerRadius={50}
              >
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">

        {/* LEFT */}
        <div className="xl:col-span-2 space-y-6">

          {/* REVENUE */}
          <div className="bg-gradient-to-r from-primary to-accent text-text p-6 rounded-2xl shadow-md">
            <p className="text-sm opacity-80">Total Revenue</p>

            <h2 className="text-3xl font-bold mt-2">
              {symbols[currency]} {revenue.toLocaleString("en-IN")}
            </h2>

            <p className="text-sm mt-2 opacity-80">
              Completed Orders: {completedOrders}
            </p>
          </div>

          {/* LOW STOCK */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="font-semibold mb-4 text-red-500">
              ⚠️ Low Stock
            </h3>

            {lowStock.length === 0 ? (
              <p className="text-gray-500">No low stock items</p>
            ) : (
              lowStock.slice(0, 5).map(p => (
                <div key={p.id} className="flex justify-between text-sm py-1">
                  <span>{p.name}</span>
                  <span className="text-red-500">{p.quantity}</span>
                </div>
              ))
            )}
          </div>

        </div>

        {/* RIGHT → RECENT ORDERS */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h3 className="font-semibold mb-4">Recent Orders</h3>

          {orders.length === 0 ? (
            <p className="text-gray-500">No orders yet</p>
          ) : (
            orders
              .slice(-6)
              .reverse()
              .map(o => (
                <div
                  key={o.id}
                  className="flex justify-between items-center border-b py-3"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {o.product || "Product"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {o.customer || "Customer"}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-sm">
                      {symbols[currency]} {o.amount}
                    </p>

                    <span
                      className={`text-xs px-2 py-1 rounded-full ${o.status === "Completed"
                          ? "bg-green-100 text-green-600"
                          : "bg-yellow-100 text-yellow-600"
                        }`}
                    >
                      {o.status || "Pending"}
                    </span>
                  </div>
                </div>
              ))
          )}
        </div>

      </div>

      {/* QUICK ACTIONS */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h3 className="font-semibold mb-4">Quick Actions</h3>

        <div className="flex gap-4 flex-wrap">
          <ActionButton text="Products" onClick={() => navigate("/products")} />
          <ActionButton text="Orders" onClick={() => navigate("/orders")} />
          <ActionButton text="Analytics" onClick={() => navigate("/analytics")} />
          <ActionButton text="Settings" onClick={() => navigate("/settings")} />
        </div>
      </div>

    </DashboardLayout>
  );
}

/* KPI CARD */
function KpiCard({ title, value, growth }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition"
    >
      <p className="text-sm text-gray-500">{title}</p>
      <h3 className="text-2xl font-bold mt-1">{value}</h3>

      {growth && (
        <p className="text-green-500 text-xs mt-2">
          ↑ {growth}%
        </p>
      )}
    </motion.div>
  );
}

/* BUTTON */
function ActionButton({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#33425b] text-white px-4 py-2 rounded-xl hover:opacity-90"
    >
      {text}
    </button>
  );
}

export default Dashboard;