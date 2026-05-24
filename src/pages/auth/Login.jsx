import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      login({ email: formData.email });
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

      {/* RIGHT SIDE (LOGIN FORM) */}
      <div className="flex items-center justify-center bg-[#07090d] px-6">

        <div className="w-full max-w-md bg-[#33425b] p-8 rounded-2xl shadow-lg">

          <h2 className="text-2xl font-bold text-center mb-6 text-[#f4f5f6]">
            Welcome Back 👋
          </h2>

          <p className="text-center text-gray-400 mb-6 text-sm">
            Login to continue
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* EMAIL */}
            <div>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-[#07090d] text-white border border-[#33425b] focus:outline-none focus:border-[#87dfd6]"
              />
              {errors.email && (
                <p className="text-red-400 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-[#07090d] text-white border border-[#33425b] focus:outline-none focus:border-[#87dfd6]"
              />
              {errors.password && (
                <p className="text-red-400 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full py-3 rounded-lg text-white font-semibold bg-[#38817a] hover:bg-[#87dfd6] transition"
            >
              Login
            </button>
          </form>

          {/* FOOTER */}
          <p className="text-sm text-center mt-6 text-gray-400">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-[#87dfd6] font-medium hover:underline"
            >
              Register
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;