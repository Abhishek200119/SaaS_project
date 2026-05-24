import { useNavigate } from "react-router-dom";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Pricing from "../../components/layout/Pricing";
import Footer from "../../components/layout/Footer";
import About from "../../components/layout/About";
import Contact from "../../components/layout/Contact";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

// 🔥 Counter
function Counter({ target, prefix = "", suffix = "" }) {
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
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

// 📊 DATA
const pieData = [
  { name: "Retained", value: 98 },
  { name: "Lost", value: 2 },
];

const COLORS = ["#87dfd6", "#e5e7eb"];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#07090d] text-[#f4f5f6] overflow-hidden">

      {/* NAVBAR */}
      <div className="flex justify-between items-center px-10 py-6 sticky top-0 z-50 backdrop-blur-md bg-[#07090d]/70">
        <h1 className="text-xl font-bold text-[#87dfd6]">NOVA</h1>

        <div className="hidden md:flex gap-8 text-gray-400">
          <span onClick={() => navigate("/")} className="hover:text-[#87dfd6] cursor-pointer">Home</span>

          <span
            onClick={() =>
              document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })
            }
            className="hover:text-[#87dfd6] cursor-pointer"
          >
            Pricing
          </span>

          <span
            onClick={() =>
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
            }
            className="hover:text-[#87dfd6] cursor-pointer"
          >
            About
          </span>

          <span
            onClick={() =>
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
            }
            className="hover:text-[#87dfd6] cursor-pointer"
          >
            Contact
          </span>
        </div>

        <button
          onClick={() => navigate("/register")}
          className="px-5 py-2 rounded-full bg-[#38817a] hover:bg-[#87dfd6] transition"
        >
          Sign Up
        </button>
      </div>

      {/* HERO */}
      <div className="grid md:grid-cols-2 items-center px-10 py-20 gap-10">
        <div>
          <h1 className="text-5xl font-bold mb-6">
            <TypeAnimation
              sequence={["Build", 2000, "Manage", 2000, "Scale", 2000]}
              speed={40}
              repeat={Infinity}
              style={{ color: "#87dfd6" }}
            />
            <br />
            Your Business Faster
          </h1>

          <p className="text-gray-400 mb-6">
            Modern dashboard to manage everything easily.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="px-8 py-3 rounded-full bg-[#38817a] hover:bg-[#87dfd6] transition"
          >
            Get Started
          </button>
        </div>

        <div className="flex justify-center">
          <img src="/1.png" className="w-[500px]" alt="dashboard" />
        </div>
      </div>

      {/* DASHBOARD */}
      <div className="px-10 mt-10">
      {/* 🔥 HEADING + TEXT */}
  <div className="text-center mb-10">
    <h2 className="text-4xl font-bold mb-4">
      Powerful Dashboard for{" "}
      <span className="text-[#87dfd6]">Modern Business</span>
    </h2>

    <p className="text-gray-400 max-w-xl mx-auto">
      Manage everything from one place — track growth, users, and performance with ease.
    </p>
  </div>

  {/* 🔥 IMAGE SECTION */}
  <div className="relative flex justify-center py-10">

    {/* DESKTOP IMAGE (BIG) */}
    <motion.img
      src="/2.png"
      alt="dashboard preview"
      className="w-[1100px] max-w-full rounded-2xl shadow-2xl"

      initial={{ opacity: 0, scale: 0.9, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    />

    {/* PHONE IMAGE (OVERLAY) */}
    <motion.img
      src="/3.png"
      alt="mobile preview"
      className="absolute bottom-[-20px] left-[10%] w-[260px] md:w-[300px] drop-shadow-2xl"

      initial={{ opacity: 0, y: 80, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}

      whileHover={{ scale: 1.08 }}
    />

  </div>

        {/* BOTTOM METRICS */}
        <div className="grid md:grid-cols-4 text-center mt-16 gap-6">
          {[
            { value: 500, label: "Clients Trust Us", suffix: "+" },
            { value: 2400, label: "Daily Active Users", suffix: "+" },
            { value: 98, label: "Retention Rate", suffix: "%" },
            { value: 12, label: "Transactions Completed", suffix: "M+" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <h2 className="text-3xl font-bold">
                <Counter target={item.value} suffix={item.suffix} />
              </h2>
              <p className="text-gray-400">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ✅ KEEP THESE (UNCHANGED) */}
      <div id="about">
        <About />
      </div>

      <div id="pricing">
        <Pricing />
      </div>

      <div id="contact">
        <Contact />
      </div>

      <Footer />
    </div>
  );
}