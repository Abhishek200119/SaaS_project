import { motion } from "framer-motion";
import { useState, useEffect } from "react";

// 🔥 Counter (same as landing)
function Counter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <div className="min-h-screen bg-[#07090d] text-[#f4f5f6] px-10 py-20">

      {/* HERO */}
      <div className="max-w-4xl">
        <h1 className="text-5xl font-bold mb-6">
          About <span className="text-[#87dfd6]">NOVA</span>
        </h1>

        <p className="text-gray-400 text-lg">
          We build modern SaaS dashboards that help businesses scale faster,
          make smarter decisions, and manage everything in one place.
        </p>
      </div>

      {/* SECTION: MISSION */}
      <div className="mt-20 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <h2 className="text-3xl font-semibold mb-4">
            Our Mission
          </h2>
          <p className="text-gray-400">
            Our goal is to simplify complex workflows with clean, powerful,
            and intuitive dashboard experiences. We focus on performance,
            usability, and beautiful design.
          </p>
        </div>

        <div className="bg-[#111827] p-8 rounded-2xl border border-[#1f2937]">
          <h3 className="text-xl mb-4">Why Choose Us</h3>

          <ul className="space-y-3 text-gray-400">
            <li>✔ Fast & scalable architecture</li>
            <li>✔ Clean and modern UI</li>
            <li>✔ Real-time analytics</li>
            <li>✔ Secure & reliable</li>
          </ul>
        </div>

      </div>

      {/* STATS */}
      {/* <div className="grid md:grid-cols-4 gap-6 mt-20">
        {[
          { value: 500, label: "Clients", suffix: "+" },
          { value: 2400, label: "Active Users", suffix: "+" },
          { value: 98, label: "Retention", suffix: "%" },
          { value: 12, label: "Countries", suffix: "+" },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl border bg-[#33425b]"
          >
            <h2 className="text-2xl font-bold">
              <Counter target={item.value} suffix={item.suffix} />
            </h2>
            <p className="text-gray-300">{item.label}</p>
          </motion.div>
        ))}
      </div> */}

      {/* FEATURES */}
      <div className="mt-20">
        <h2 className="text-3xl font-semibold mb-10">
          What We Offer
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Analytics",
              desc: "Track performance with real-time insights.",
            },
            {
              title: "User Management",
              desc: "Manage users and roles efficiently.",
            },
            {
              title: "Automation",
              desc: "Save time with smart automation tools.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#111827] border border-[#1f2937]"
            >
              <h3 className="text-xl mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TEAM / VISION */}
      <div className="mt-20 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-semibold mb-4">
          Built for the Future 🚀
        </h2>
        <p className="text-gray-400">
          NOVA is designed to evolve with your business. We continuously improve
          our platform to deliver better performance, better insights, and a
          better experience.
        </p>
      </div>

    </div>
  );
}