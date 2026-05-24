import { useState, useEffect } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const [newCustomer, setNewCustomer] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    const stored = localStorage.getItem("saas-customers");
    if (stored) {
      setCustomers(JSON.parse(stored));
    }
  }, []);

  const saveCustomers = (updated) => {
    setCustomers(updated);
    localStorage.setItem("saas-customers", JSON.stringify(updated));
  };

  const handleAddCustomer = (e) => {
    e.preventDefault();

    const customer = {
      id: Date.now(),
      name: newCustomer.name,
      email: newCustomer.email,
      phone: newCustomer.phone,
      joined: new Date().toLocaleDateString(),
    };

    saveCustomers([...customers, customer]);
    setIsOpen(false);
    setNewCustomer({ name: "", email: "", phone: "" });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this customer?")) return;
    saveCustomers(customers.filter((c) => c.id !== id));
  };

  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  const currentCustomers = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <DashboardLayout>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#33425b]">Customers</h2>

        <div className="flex gap-3">
          <input
            placeholder="Search..."
            value={searchTerm}
            onChange={(e)=>{
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="border px-4 py-2 rounded-lg"
          />

          <button
            onClick={()=>setIsOpen(true)}
            className="bg-[#33425b] text-white px-4 py-2 rounded-lg"
          >
            + Add
          </button>
        </div>
      </div>

      {/* 🔥 SINGLE CARD (TABLE + PAGINATION INSIDE) */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">

        {/* TABLE */}
        <table className="w-full text-left">

          <thead className="bg-[#f4f5f6] text-sm">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Phone</th>
              <th className="px-6 py-3">Joined</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {currentCustomers.map((c) => (
              <tr key={c.id} className="border-t">
                <td className="px-6 py-4">#{c.id}</td>
                <td className="px-6 py-4">{c.name}</td>
                <td className="px-6 py-4">{c.email}</td>
                <td className="px-6 py-4">{c.phone}</td>
                <td className="px-6 py-4">{c.joined}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={()=>handleDelete(c.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

        {/* 🔥 PAGINATION INSIDE SAME CARD */}
        <div className="flex justify-between items-center px-6 py-4 border-t bg-gray-50">

          {/* LEFT */}
          <div className="flex items-center gap-2">
            <select
              value={itemsPerPage}
              onChange={(e)=>{
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border px-3 py-1 rounded-lg"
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
                onClick={()=>setCurrentPage(i+1)}
                className={`w-8 h-8 rounded-lg ${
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
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-96">

            <h3 className="mb-4 font-semibold">Add Customer</h3>

            <form onSubmit={handleAddCustomer} className="space-y-4">

              <input
                placeholder="Name"
                value={newCustomer.name}
                onChange={(e)=>setNewCustomer({...newCustomer,name:e.target.value})}
                className="w-full border p-2 rounded"
              />

              <input
                placeholder="Email"
                value={newCustomer.email}
                onChange={(e)=>setNewCustomer({...newCustomer,email:e.target.value})}
                className="w-full border p-2 rounded"
              />

              <input
                placeholder="Phone"
                value={newCustomer.phone}
                onChange={(e)=>setNewCustomer({...newCustomer,phone:e.target.value})}
                className="w-full border p-2 rounded"
              />

              <button className="w-full bg-[#33425b] text-white py-2 rounded">
                Add Customer
              </button>

            </form>

          </div>
        </div>
      )}

    </DashboardLayout>
  );
}

export default Customers;