import { useState } from "react";
import { motion } from "framer-motion";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  const plans = [
    {
      name: "Starter",
      priceMonthly: 29,
      priceYearly: 29 * 12 * 0.8,
      features: [
        "Up to 5 Units",
        "Basic Reporting",
        "Tenant Portal",
        "Email Support",
      ],
    },
    {
      name: "Professional",
      priceMonthly: 79,
      priceYearly: 79 * 12 * 0.8,
      features: [
        "Up to 50 Units",
        "Advanced Analytics",
        "Priority Support",
        "AI Features",
      ],
    },
    {
      name: "Enterprise",
      custom: true,
      features: [
        "Unlimited Units",
        "Custom API",
        "Dedicated Manager",
        "Full Support",
      ],
    },
  ];

  return (
    <div id="pricing" className="px-10 py-20 text-center">
      <h1 className="text-4xl font-bold mb-4">
        Simple, Transparent Pricing
      </h1>

      <p className="text-gray-400 mb-8">
        Choose the plan that fits your needs
      </p>

      {/* TOGGLE */}
      <div className="flex justify-center items-center gap-4 mb-12">
        <span className={!yearly ? "text-secondary" : "text-gray-400"}>
          Monthly
        </span>

        <div
          onClick={() => setYearly(!yearly)}
          className="w-14 h-8 bg-gray-700 rounded-full flex items-center px-1 cursor-pointer"
        >
          <motion.div
            layout
            className="w-6 h-6 bg-secondary rounded-full"
            animate={{ x: yearly ? 24 : 0 }}
          />
        </div>

        <span className={yearly ? "text-secondary" : "text-gray-400"}>
          Yearly <span className="text-green-400">(Save 20%)</span>
        </span>
      </div>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            className="group relative p-8 rounded-2xl border border-gray-700 overflow-hidden cursor-pointer transition-all duration-300"
          >
            {/* HOVER GLOW */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-br from-secondary/20 to-cyan-400/10 blur-xl"></div>

            {/* CONTENT */}
            <div className="relative z-10">

              <h2 className="text-2xl font-semibold mb-2 group-hover:text-secondary transition">
                {plan.name}
              </h2>

              <div className="text-4xl font-bold mb-6 group-hover:text-secondary transition">
                {plan.custom
                  ? "Custom"
                  : `₹${yearly
                      ? plan.priceYearly.toFixed(0)
                      : plan.priceMonthly}`}
                {!plan.custom && (
                  <span className="text-sm text-gray-400">/mo</span>
                )}
              </div>

              <ul className="text-gray-400 mb-6 space-y-2 text-left">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="group-hover:text-gray-200 transition">
                    ✔ {f}
                  </li>
                ))}
              </ul>

              {/* BUTTON */}
              <button
                className="w-full py-3 rounded-full bg-gray-800 text-gray-300 transition-all duration-300 group-hover:bg-secondary group-hover:text-white"
              >
                {plan.custom ? "Contact Sales" : "Get Started"}
              </button>

            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}