import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { Eye, EyeOff, FileSearch, MessageSquareText, Video, Loader2 } from "lucide-react";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    try {
      const response = await loginUser(form);

      // Save JWT Token
      localStorage.setItem("token", response.access_token);

      // Save Email
      localStorage.setItem("email", form.email);

      alert("Login Successful ✅");

      navigate("/dashboard");

    } catch (error) {
      console.log("Error:", error.response?.data);
      alert("Invalid Email or Password ❌");
    }
  };

  // UI-only additions below — do not alter handleLogin/handleChange/form
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLoginClick = async () => {
    setIsLoggingIn(true);
    try {
      await handleLogin();
    } finally {
      setIsLoggingIn(false);
    }
  };

  const features = [
    {
      icon: FileSearch,
      title: "Resume Analyzer",
      description: "Improve your ATS score using AI-powered resume analysis.",
    },
    {
      icon: MessageSquareText,
      title: "AI Career Coach",
      description: "Get personalized interview preparation and career guidance.",
    },
    {
      icon: Video,
      title: "Mock Interviews",
      description: "Practice AI-powered interviews before placement drives.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col lg:flex-row">
      {/* LEFT: Branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-center px-16 py-12 border-r border-[#334155]">
        <div className="max-w-md">
          <h1 className="text-4xl font-bold text-[#F8FAFC] tracking-tight mb-3">
            DevMentor AI
          </h1>
          <p className="text-lg text-[#94A3B8] mb-12">
            AI Career Development Platform
          </p>

          <div className="flex flex-col gap-4">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex items-start gap-4 p-5 rounded-xl border border-[#334155] bg-[#111827] shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200"
              >
                <div className="shrink-0 w-10 h-10 rounded-lg bg-[#2563EB]/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#2563EB]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F8FAFC] mb-1">
                    {title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: Login */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 sm:px-10">
        {/* Mobile-only brand header */}
        <div className="lg:hidden text-center mb-8">
          <h1 className="text-2xl font-bold text-[#F8FAFC] tracking-tight">
            DevMentor AI
          </h1>
          <p className="text-sm text-[#94A3B8] mt-1">
            AI Career Development Platform
          </p>
        </div>

        <div className="w-full max-w-md bg-[#111827] border border-[#334155] rounded-2xl shadow-2xl shadow-black/40 p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-[#F8FAFC] mb-2">
            Welcome Back
          </h2>
          <p className="text-sm text-[#94A3B8] mb-8">
            Sign in to continue your career journey.
          </p>

          <div className="mb-5">
            <label className="block text-sm font-medium text-[#F8FAFC] mb-1.5">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-[#F8FAFC] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                className="w-full px-4 py-2.5 pr-11 rounded-lg bg-[#020617] text-[#F8FAFC] placeholder-[#94A3B8]/60 border border-[#334155] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/30 text-sm transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mb-7">
            <label className="flex items-center gap-2 text-sm text-[#94A3B8] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe((prev) => !prev)}
                className="w-4 h-4 rounded border-[#334155] bg-[#020617] text-[#2563EB] focus:ring-[#2563EB] focus:ring-offset-0 cursor-pointer"
              />
              Remember me
            </label>
            <button
              type="button"
              className="text-sm text-[#2563EB] hover:text-[#3B82F6] transition-colors"
            >
              Forgot password?
            </button>
          </div>

          <button
            onClick={handleLoginClick}
            disabled={isLoggingIn}
            className="w-full bg-[#2563EB] hover:bg-[#3B82F6] disabled:opacity-70 disabled:cursor-not-allowed text-white py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#2563EB]/20"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </button>

          <p className="text-center text-sm text-[#94A3B8] mt-6">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-[#2563EB] hover:text-[#3B82F6] font-medium transition-colors"
            >
              Register
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;