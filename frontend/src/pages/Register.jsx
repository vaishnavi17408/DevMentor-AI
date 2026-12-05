import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "student",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    try {
      const response = await registerUser(form);

      alert(response.message || "Registration Successful ✅");
      navigate("/login");
    } catch (error) {
      const msg =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        "Registration Failed";
      alert(msg);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-6 py-12 sm:px-10">
      <div className="w-full max-w-md bg-[#111827] border border-[#334155] rounded-2xl shadow-2xl shadow-black/40 p-8 sm:p-10">

        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#F8FAFC] tracking-tight mb-1">
            DevMentor AI
          </h1>
          <h2 className="text-xl font-semibold text-[#F8FAFC] mb-2">
            Create Your Account
          </h2>
          <p className="text-sm text-[#94A3B8]">
            Start your AI-powered career journey.
          </p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-[#F8FAFC] mb-1.5">
            Full Name
          </label>
          <input
            type="text"
            name="full_name"
            placeholder="John Doe"
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-[#F8FAFC] mb-1.5">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-[#F8FAFC] mb-1.5">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
          />
        </div>

        <button
          onClick={handleRegister}
          className="w-full bg-[#2563EB] hover:bg-[#3B82F6] text-white py-2.5 rounded-lg font-semibold text-sm transition-colors duration-200 shadow-lg shadow-[#2563EB]/20"
        >
          Register
        </button>

        <p className="text-center text-sm text-[#94A3B8] mt-6">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-[#2563EB] hover:text-[#3B82F6] font-medium transition-colors"
          >
            Sign in
          </button>
        </p>

      </div>
    </div>
  );
}

export default Register;