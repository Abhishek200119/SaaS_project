import { useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import Modal from "../../components/ui/Modal";

function Billing() {
  const [bills, setBills] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const [isOpen, setIsOpen] = useState(false);

  const [newBill, setNewBill] = useState({
    customer: "",
    amount: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  /* LOAD */
  useEffect(() => {
    const stored = localStorage.getItem("saas-billing");
    if (stored) {
      setBills(JSON.parse(stored));
    } else {
      const demo = [
        {
          id: 5001,
          customer: "Rahul Sharma",
          amount: 1200,
          status: "Paid",
          date: "12/03/2026",
        },
      ];
      setBills(demo);
      localStorage.setItem("saas-billing", JSON.stringify(demo));
    }
  }, []);

  /* STATUS STYLE */
  const getStatusStyle = (status) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-700";
      case "Failed":
        return "bg-red-100 text-red-700";
      default:
        return "bg-yellow-100 text-yellow-700";
    }
  };

  /* ADD */
  const handleAddBill = (e) => {
    e.preventDefault();

    const bill = {
      id: Date.now(),
      customer: newBill.customer,
      amount: Number(newBill.amount),
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    const updated = [...bills, bill];

    setBills(updated);
    localStorage.setItem("saas-billing", JSON.stringify(updated));

    setIsOpen(false);
    setNewBill({ customer: "", amount: "" });
  };

  /* DELETE */
  const handleDelete = (id) => {
    const updated = bills.filter((b) => b.id !== id);

    setBills(updated);
    localStorage.setItem("saas-billing", JSON.stringify(updated));
  };

  /* STATUS CHANGE */
  const handleStatusChange = (id, status) => {
    const updated = bills.map((b) =>
      b.id === id ? { ...b, status } : b
    );

    setBills(updated);
    localStorage.setItem("saas-billing", JSON.stringify(updated));
  };

  const filtered = bills.filter((b) =>
    b.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const currentBills = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <DashboardLayout>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">

        <h2 className="text-2xl font-bold text-[#33425b]">
          Billing
        </h2>

        <div className="flex items-center gap-3 flex-wrap">

          <input
            type="text"
            placeholder="Search customer..."
            className="border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
            value={searchTerm}
            onChange={(e)=>setSearchTerm(e.target.value)}
          />

          <button
            onClick={()=>setIsOpen(true)}
            className="bg-[#33425b] hover:bg-[#38817a] text-white px-4 py-2 rounded-lg transition"
          >
            + Create Invoice
          </button>

        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">

        <table className="w-full text-left">

          <thead className="bg-[#f4f5f6] text-[#33425b] text-sm">
            <tr>
              <th className="px-6 py-3">Invoice ID</th>
              <th className="px-6 py-3">Customer</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Actions</th>
            </tr>
          </thead>

          <tbody className="text-sm">

            {currentBills.map((bill)=>(
              <tr key={bill.id} className="border-t hover:bg-[#f9fafb] transition">

                <td className="px-6 py-4 text-gray-500">#{bill.id}</td>

                <td className="px-6 py-4 font-medium text-[#33425b]">
                  {bill.customer}
                </td>

                <td className="px-6 py-4 font-medium">
                  ₹ {bill.amount.toLocaleString("en-IN")}
                </td>

                <td className="px-6 py-4">

                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(bill.status)}`}>
                    {bill.status}
                  </span>

                  <div className="mt-2">
                    <select
                      value={bill.status}
                      onChange={(e)=>handleStatusChange(bill.id,e.target.value)}
                      className="border rounded px-2 py-1 text-xs focus:ring-1 focus:ring-[#38817a]"
                    >
                      <option>Pending</option>
                      <option>Paid</option>
                      <option>Failed</option>
                    </select>
                  </div>

                </td>

                <td className="px-6 py-4 text-gray-500">
                  {bill.date}
                </td>

                <td className="px-6 py-4">
                  <button
                    onClick={()=>handleDelete(bill.id)}
                    className="text-red-500 hover:text-red-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </td>

              </tr>
            ))}

          </tbody>
        </table>

        {/* PAGINATION (UNCHANGED) */}
        <div className="flex justify-between items-center px-6 py-4 border-t flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <select
              value={itemsPerPage}
              onChange={(e)=>setItemsPerPage(Number(e.target.value))}
              className="border px-2 py-1 rounded focus:ring-1 focus:ring-[#38817a]"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
            <span className="text-sm text-gray-600">Items per page</span>
          </div>

          <div className="flex gap-2 flex-wrap">
            {[...Array(totalPages)].map((_,index)=>(
              <button
                key={index}
                onClick={()=>setCurrentPage(index+1)}
                className={`px-3 py-1 rounded-lg text-sm transition ${
                  currentPage===index+1
                    ? "bg-[#33425b] text-white"
                    : "bg-gray-200 hover:bg-[#87dfd6]/40"
                }`}
              >
                {index+1}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* MODAL (UNCHANGED) */}
      <Modal isOpen={isOpen} onClose={()=>setIsOpen(false)}>
        <form onSubmit={handleAddBill} className="space-y-4">
          <h3 className="text-lg font-semibold text-[#33425b]">
            Create Invoice
          </h3>

          <input
            type="text"
            placeholder="Customer Name"
            value={newBill.customer}
            onChange={(e)=>setNewBill({...newBill,customer:e.target.value})}
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
            required
          />

          <input
            type="number"
            placeholder="Amount"
            value={newBill.amount}
            onChange={(e)=>setNewBill({...newBill,amount:e.target.value})}
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
            required
          />

          <button
            type="submit"
            className="w-full bg-[#33425b] hover:bg-[#38817a] text-white py-2 rounded-lg transition"
          >
            Create Invoice
          </button>
        </form>
      </Modal>

    </DashboardLayout>
  );
}

export default Billing;