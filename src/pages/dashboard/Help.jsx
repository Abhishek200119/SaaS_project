import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";

function Help() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: "How to add a product?",
      answer: "Go to Products page and click on '+ Add Product'. Fill details and submit.",
    },
    {
      question: "How to manage orders?",
      answer: "Navigate to Orders page where you can update order status and track them.",
    },
    {
      question: "How to create invoice?",
      answer: "Go to Billing section and click on 'Create Invoice'.",
    },
    {
      question: "How to add employees?",
      answer: "Open Employees page and click '+ Add Employee'.",
    },
  ];

  return (
    <DashboardLayout>

      {/* HEADER */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#33425b]">
          Help & Support
        </h2>
        <p className="text-gray-500 mt-1">
          Find answers or contact support
        </p>
      </div>

      {/* FAQ */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-6">

        <h3 className="text-lg font-semibold mb-4 text-[#33425b]">
          Frequently Asked Questions
        </h3>

        <div className="space-y-3">

          {faqs.map((faq, index) => (
            <div
              key={index}
              onClick={() =>
                setOpenFAQ(openFAQ === index ? null : index)
              }
              className="border rounded-xl p-4 cursor-pointer hover:bg-[#f9fafb] transition"
            >

              <div className="flex justify-between items-center">

                <h4 className="font-medium text-[#33425b]">
                  {faq.question}
                </h4>

                <span className="text-[#38817a] text-lg font-bold">
                  {openFAQ === index ? "−" : "+"}
                </span>

              </div>

              {openFAQ === index && (
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              )}

            </div>
          ))}

        </div>

      </div>

      {/* CONTACT */}
      <div className="bg-white rounded-2xl shadow-md p-6">

        <h3 className="text-lg font-semibold mb-4 text-[#33425b]">
          Contact Support
        </h3>

        <form className="space-y-4">

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
          />

          <textarea
            rows="4"
            placeholder="Describe your issue..."
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-[#38817a] outline-none"
          />

          <button
            type="submit"
            className="bg-[#33425b] hover:bg-[#38817a] text-white px-5 py-2 rounded-lg transition"
          >
            Submit Request
          </button>

        </form>

      </div>

    </DashboardLayout>
  );
}

export default Help;