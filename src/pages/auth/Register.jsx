import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";

function Register() {
  const { login } = useAuth(); // you can replace with register API later
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState("owner");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      login({ email: formData.email, role }); // mock signup
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2">

     {/* LEFT SIDE (IMAGE + OVERLAY) */}
<div className="relative hidden md:flex items-center justify-center">

  {/* IMAGE */}
  <img
    src="/1.png"
    alt="bg"
    className="absolute w-full h-full object-cover"
  />

  {/* OVERLAY */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#33425b]/90 to-[#87dfd6]/70"></div>

  {/* CONTENT */}
  <div className="relative z-10 px-10 text-white">

    <h1 className="text-4xl font-bold mb-6">
      Powerful SaaS <br />
      <span className="text-[#87dfd6]">Dashboard Experience</span>
    </h1>

    <p className="text-gray-200 mb-10 max-w-md">
      Monitor performance, analyze insights, and manage everything from one smart dashboard.
    </p>

    {/* STATS */}
    <div className="flex gap-6">
      {[
        { value: "10K+", label: "Users" },
        { value: "1.2M+", label: "Data Points" },
        { value: "99.9%", label: "Uptime" },
      ].map((item, i) => (
        <div
          key={i}
          className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-xl text-center"
        >
          <h2 className="text-xl font-bold">{item.value}</h2>
          <p className="text-sm text-gray-200">{item.label}</p>
        </div>
      ))}
    </div>

  </div>
</div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center bg-[#07090d] px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-[#33425b]/60 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-[#33425b]"
        >

          <h2 className="text-2xl font-bold text-center mb-2 text-[#f4f5f6]">
            Create Account 🚀
          </h2>

          <p className="text-center text-gray-400 mb-6 text-sm">
            Sign up to get started
          </p>

       

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* NAME */}
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-[#07090d] text-white border border-[#33425b] focus:border-[#87dfd6]"
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-[#07090d] text-white border border-[#33425b] focus:border-[#87dfd6]"
            />

            {/* PASSWORD */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-[#07090d] text-white border border-[#33425b] focus:border-[#87dfd6]"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 cursor-pointer text-gray-400"
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>

            {/* CONFIRM PASSWORD */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-[#07090d] text-white border border-[#33425b] focus:border-[#87dfd6]"
            />

            {/* ERROR */}
            {errors.confirmPassword && (
              <p className="text-red-400 text-sm">
                {errors.confirmPassword}
              </p>
            )}

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg text-white font-semibold bg-[#38817a] hover:bg-[#87dfd6] transition"
            >
              Sign Up
            </button>
          </form>

          {/* FOOTER */}
          <p className="text-sm text-center mt-6 text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[#87dfd6] font-medium hover:underline"
            >
              Login
            </Link>
          </p>

        </motion.div>
      </div>
    </div>
  );
}

export default Register;