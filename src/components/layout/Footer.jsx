export default function Footer() {
  return (
    <div
      className="mt-20 border-t"
      style={{ background: "#07090d", borderColor: "#33425b" }}
    >
      <div className="px-10 py-12 grid md:grid-cols-4 gap-10">

        {/* LOGO + DESC */}
        <div>
          <h1 className="text-xl font-bold mb-4 text-[#87dfd6]">
            NOVA
          </h1>
          <p className="text-gray-400">
            Modern SaaS platform to manage your business, analytics and growth easily.
          </p>
        </div>

      {/* QUICK LINKS */}
<div>
  <h2 className="font-semibold mb-4 text-[#f4f5f6]">Quick Links</h2>

  <ul className="space-y-2 text-gray-400">

    <li
      onClick={() =>
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
      className="hover:text-[#87dfd6] cursor-pointer"
    >
      Home
    </li>

    <li
      onClick={() =>
        document
          .getElementById("pricing")
          .scrollIntoView({ behavior: "smooth" })
      }
      className="hover:text-[#87dfd6] cursor-pointer"
    >
      Pricing
    </li>

    <li
      onClick={() =>
        document
          .getElementById("about")
          .scrollIntoView({ behavior: "smooth" })
      }
      className="hover:text-[#87dfd6] cursor-pointer"
    >
      About
    </li>

    <li
      onClick={() =>
        document
          .getElementById("contact")
          .scrollIntoView({ behavior: "smooth" })
      }
      className="hover:text-[#87dfd6] cursor-pointer"
    >
      Contact
    </li>

  </ul>
</div>

        {/* CONTACT */}
        <div>
          <h2 className="font-semibold mb-4 text-[#f4f5f6]">Contact</h2>
          <ul className="space-y-2 text-gray-400">
            <li>Email: support@nova.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: India</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h2 className="font-semibold mb-4 text-[#f4f5f6]">Follow Us</h2>
          <div className="flex gap-4">

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#33425b] hover:bg-[#38817a] cursor-pointer transition">
              <span>🌐</span>
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#33425b] hover:bg-[#38817a] cursor-pointer transition">
              <span>📘</span>
            </div>

            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#33425b] hover:bg-[#38817a] cursor-pointer transition">
              <span>📸</span>
            </div>

          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="text-center py-6 border-t text-gray-500"
        style={{ borderColor: "#33425b" }}
      >
        © 2026 NOVA. All rights reserved.
      </div>
    </div>
  );
}