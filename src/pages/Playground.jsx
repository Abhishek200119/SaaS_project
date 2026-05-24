import { useState, useEffect } from "react";

export default function Playground() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);
    document.documentElement.classList.toggle("dark", saved === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";

    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <div className="min-h-screen p-8 transition-all duration-500 
      bg-gradient-to-br from-gray-100 to-gray-200 
      dark:from-gray-900 dark:to-black">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Theme Playground
        </h1>

        <button
          onClick={toggleTheme}
          className="px-5 py-2 rounded-xl font-medium 
          bg-black text-white dark:bg-white dark:text-black 
          transition-all duration-300"
        >
          {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* Card 1 */}
        <div className="p-6 rounded-2xl shadow-lg 
          bg-white text-gray-800 
          dark:bg-gray-800 dark:text-white 
          transition-all duration-300">
          <h2 className="text-xl font-semibold mb-2">Card</h2>
          <p className="text-sm opacity-80">
            Background and text colors adapt to theme.
          </p>
        </div>

        {/* Card 2 */}
        <div className="p-6 rounded-2xl shadow-lg 
          bg-white text-gray-800 
          dark:bg-gray-800 dark:text-white 
          transition-all duration-300">
          <h2 className="text-xl font-semibold mb-2">Button</h2>
          <button className="mt-3 px-4 py-2 rounded-lg 
            bg-blue-600 text-white 
            dark:bg-blue-400 dark:text-black">
            Action
          </button>
        </div>

        {/* Card 3 */}
        <div className="p-6 rounded-2xl shadow-lg 
          bg-white text-gray-800 
          dark:bg-gray-800 dark:text-white 
          transition-all duration-300">
          <h2 className="text-xl font-semibold mb-2">Input</h2>
          <input
            placeholder="Type here..."
            className="mt-3 w-full px-3 py-2 rounded-lg border 
            bg-gray-100 text-black 
            dark:bg-gray-700 dark:text-white dark:border-gray-600"
          />
        </div>
      </div>

      {/* Footer Box */}
      <div className="mt-10 p-6 rounded-2xl 
        bg-white shadow-md 
        dark:bg-gray-800 dark:text-white 
        transition-all duration-300">
        <p className="text-center">
          ✨ Notice how background, cards, buttons, and inputs all change
        </p>
      </div>
    </div>
  );
}