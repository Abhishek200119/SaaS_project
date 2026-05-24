import { useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ PAGINATION STATES
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const [isOpen, setIsOpen] = useState(false);

  const [newOrder, setNewOrder] = useState({
    customer: "",
    amount: "",
    status: "Pending",
  });

  /* ---------------- LOAD ---------------- */
  useEffect(() => {
    const stored = localStorage.getItem("saas-orders");

    if (stored) {
      setOrders(JSON.parse(stored));
    } else {
      const demo = [
        {
          id: 1001,
          customer: "Rahul Sharma",
          amount: 1200,
          status: "Pending",
          date: "12/03/2026",
        },
        {
          id: 1002,
          customer: "Priya Singh",
          amount: 2500,
          status: "Completed",
          date: "13/03/2026",
        },
      ];

      setOrders(demo);
      localStorage.setItem("saas-orders", JSON.stringify(demo));
    }
  }, []);

  /* ---------------- SAVE ---------------- */
  const saveOrders = (updated) => {
    setOrders(updated);
    localStorage.setItem("saas-orders", JSON.stringify(updated));
  };

  /* ---------------- STATUS UPDATE ---------------- */
  const handleStatusChange = (id, newStatus) => {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status: newStatus } : o
    );
    saveOrders(updated);
  };

  /* ---------------- CREATE ORDER ---------------- */
  const handleCreateOrder = (e) => {
    e.preventDefault();

    if (!newOrder.customer || !newOrder.amount) {
      alert("Please fill all fields");
      return;
    }

    const order = {
      id: Date.now(),
      customer: newOrder.customer,
      amount: Number(newOrder.amount),
      status: newOrder.status,
      date: new Date().toLocaleDateString(),
    };

    const updated = [...orders, order];
    saveOrders(updated);

    setNewOrder({ customer: "", amount: "", status: "Pending" });
    setIsOpen(false);
  };

  /* ---------------- COUNTS ---------------- */
  const total = orders.length;
  const pending = orders.filter((o) => o.status === "Pending").length;
  const completed = orders.filter((o) => o.status === "Completed").length;

  /* ---------------- FILTER ---------------- */
  const filtered = orders.filter((o) =>
    o.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ PAGINATION LOGIC
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const currentOrders = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  /* ---------------- STATUS STYLE ---------------- */
  const statusStyle = (status) => {
    if (status === "Completed")
      return "bg-green-100 text-green-700";
    if (status === "Pending")
      return "bg-yellow-100 text-yellow-700";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <DashboardLayout>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-primary">
          Orders Summary
        </h2>

        <button
          onClick={() => setIsOpen(true)}
          className="bg-accent text-white px-4 py-2 rounded-lg"
        >
          + Create Order
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">All Orders</p>
          <h3 className="text-xl font-bold">{total}</h3>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">Pending</p>
          <h3 className="text-xl font-bold">{pending}</h3>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-sm text-gray-500">Completed</p>
          <h3 className="text-xl font-bold">{completed}</h3>
        </div>

      </div>

      {/* TOOLBAR */}
      <div className="bg-white p-4 rounded-xl shadow-sm mb-4 flex justify-between items-center">

        <input
          type="text"
          placeholder="Search..."
          className="border px-4 py-2 rounded-lg w-64"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1); // ✅ reset page
          }}
        />

        <div className="flex gap-2">
          <button className="border px-3 py-2 rounded-lg">
            Filter
          </button>
          <button className="border px-3 py-2 rounded-lg">
            Export
          </button>
        </div>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>

          <tbody>

            {currentOrders.map((order) => (
              <tr key={order.id} className="border-t hover:bg-gray-50">

                <td className="px-6 py-4">{order.customer}</td>

                <td className="px-6 py-4 text-gray-500">
                  {order.date}
                </td>

                <td className="px-6 py-4 font-medium">
                  ₹ {order.amount}
                </td>

                <td className="px-6 py-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                    className={`px-3 py-1 rounded-full text-xs border outline-none ${statusStyle(order.status)}`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                  </select>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

        {/* ✅ PAGINATION UI */}
        <div className="flex justify-between items-center px-6 py-4 border-t">

          {/* LEFT */}
          <div className="flex items-center gap-2">
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border px-3 py-1 rounded"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>

            <span className="text-sm text-gray-600">
              Items per page
            </span>
          </div>

          {/* RIGHT */}
          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 rounded ${
                  currentPage === i + 1
                    ? "bg-[#33425b] text-white"
                    : "bg-gray-200"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* MODAL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white p-6 rounded-xl w-96">

            <h3 className="text-lg font-semibold mb-4">
              Create Order
            </h3>

            <form onSubmit={handleCreateOrder} className="space-y-4">

              <input
                type="text"
                placeholder="Customer Name"
                value={newOrder.customer}
                onChange={(e) =>
                  setNewOrder({ ...newOrder, customer: e.target.value })
                }
                className="w-full border px-3 py-2 rounded-lg"
              />

              <input
                type="number"
                placeholder="Amount"
                value={newOrder.amount}
                onChange={(e) =>
                  setNewOrder({ ...newOrder, amount: e.target.value })
                }
                className="w-full border px-3 py-2 rounded-lg"
              />

              <select
                value={newOrder.status}
                onChange={(e) =>
                  setNewOrder({ ...newOrder, status: e.target.value })
                }
                className="w-full border px-3 py-2 rounded-lg"
              >
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>

              <button
                type="submit"
                className="w-full bg-accent text-white py-2 rounded-lg"
              >
                Create Order
              </button>

            </form>

          </div>

        </div>
      )}

    </DashboardLayout>
  );
}

export default Orders;