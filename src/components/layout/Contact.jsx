import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

      {/* LEFT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-4 text-[#87dfd6]">
          Contact Us
        </h2>

        <p className="text-gray-400 mb-6">
          Have questions or need help? Reach out to us and our team will get back to you quickly.
        </p>

        <div className="space-y-4 text-gray-300">
          <p>📧 support@nova.com</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Bangalore, India</p>
        </div>
      </motion.div>

      {/* RIGHT SIDE FORM */}
      <motion.form
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-[#33425b] p-6 rounded-2xl border border-[#33425b] space-y-4"
      >
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 rounded-lg bg-[#1e293b] text-white outline-none"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 rounded-lg bg-[#1e293b] text-white outline-none"
        />

        <textarea
          rows="4"
          placeholder="Your Message"
          className="w-full p-3 rounded-lg bg-[#1e293b] text-white outline-none"
        />

        <button
          type="submit"
          className="w-full py-3 rounded-full bg-[#38817a] hover:bg-[#87dfd6] transition"
        >
          Send Message
        </button>
      </motion.form>
    </div>
  );
}