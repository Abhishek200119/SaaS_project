import DashboardLayout from "../../components/layout/DashboardLayout";
import { useState } from "react";

function Settings() {
  const [companyName, setCompanyName] = useState(
    localStorage.getItem("company-name") || "Product SaaS"
  );

  const [currency, setCurrency] = useState(
    localStorage.getItem("currency") || "INR"
  );

  const [itemsPerPage, setItemsPerPage] = useState(
    Number(localStorage.getItem("items-per-page")) || 10
  );

  const [autoApprove, setAutoApprove] = useState(
    localStorage.getItem("auto-approve") === "true"
  );

  const [revenueTarget, setRevenueTarget] = useState(
    Number(localStorage.getItem("revenue-target")) || 100000
  );

  const handleSave = () => {
    localStorage.setItem("company-name", companyName);
    localStorage.setItem("currency", currency);
    localStorage.setItem("items-per-page", itemsPerPage.toString());
    localStorage.setItem("auto-approve", autoApprove.toString());
    localStorage.setItem("revenue-target", revenueTarget.toString());

    alert("Settings saved successfully!");
  };

  const handleResetData = () => {
    const confirmReset = window.confirm(
      "Are you sure you want to delete all products?"
    );

    if (confirmReset) {
      localStorage.removeItem("saas-products");
      alert("All product data cleared!");
    }
  };

  return (
    <DashboardLayout>

      {/* HEADER */}
      <h2 className="text-2xl font-bold mb-6 text-[#33425b]">
        Settings
      </h2>

      <div className="bg-white rounded-2xl shadow-md p-8 max-w-3xl space-y-10">

        {/* GENERAL */}
        <div>
          <h3 className="text-lg font-semibold mb-6 border-b pb-2 text-[#33425b]">
            General Settings
          </h3>

          {/* Company Name */}
          <label className="block mb-2 font-medium text-gray-600">
            Company Name
          </label>
          <input
            type="text"
            value={companyName}
            onChange={(e)=>setCompanyName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg mb-6 focus:ring-2 focus:ring-[#38817a] outline-none"
          />

          {/* Currency */}
          <label className="block mb-2 font-medium text-gray-600">
            Currency
          </label>
          <select
            value={currency}
            onChange={(e)=>setCurrency(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg mb-6 focus:ring-2 focus:ring-[#38817a] outline-none"
          >
            <option value="INR">₹ INR</option>
            <option value="USD">$ USD</option>
            <option value="EUR">€ EUR</option>
          </select>

          {/* Items */}
          <label className="block mb-2 font-medium text-gray-600">
            Default Items Per Page
          </label>
          <select
            value={itemsPerPage}
            onChange={(e)=>setItemsPerPage(Number(e.target.value))}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>

        {/* BUSINESS */}
        <div>
          <h3 className="text-lg font-semibold mb-6 border-b pb-2 text-[#33425b]">
            Business Settings
          </h3>

          {/* Auto Approve */}
          <label className="flex items-center gap-3 mb-6 text-gray-600">
            <input
              type="checkbox"
              checked={autoApprove}
              onChange={(e)=>setAutoApprove(e.target.checked)}
              className="w-4 h-4 accent-[#38817a]"
            />
            Auto Approve Products
          </label>

          {/* Revenue */}
          <label className="block mb-2 font-medium text-gray-600">
            Revenue Target
          </label>
          <input
            type="number"
            value={revenueTarget}
            onChange={(e)=>setRevenueTarget(Number(e.target.value))}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
          />
        </div>

        {/* ACTIONS */}
        <div className="flex gap-4 pt-4 border-t flex-wrap">

          <button
            onClick={handleSave}
            className="bg-[#33425b] hover:bg-[#38817a] text-white px-6 py-2 rounded-lg transition"
          >
            Save Settings
          </button>

          <button
            onClick={handleResetData}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition"
          >
            Reset Product Data
          </button>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default Settings;