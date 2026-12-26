import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import AuthLayout from "../components/AuthLayout";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    if (errorMsg) setErrorMsg("");
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    if (isRegistering) return;
    setErrorMsg("");
    setIsRegistering(true);
    try {
      const payload = {
        full_name: form.full_name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      };
      const response = await registerUser(payload);

      alert(response.message || "Registration Successful ✅");
      navigate("/login");
    } catch (error) {
      const msg = !error.response
        ? "Unable to reach the server. Please check your connection and try again."
        : error.response.data?.message ||
          error.response.data?.detail ||
          "Registration Failed. Please try again.";
      setErrorMsg(msg);
    } finally {
      setIsRegistering(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleRegister();
  };

  return (
    <AuthLayout
      title="Create Your Account"
      subtitle="Start your AI-powered developer career journey."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMsg && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-sm"
          >
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div className="leading-snug">
              <p>{errorMsg}</p>
              {errorMsg.toLowerCase().includes("already registered") && (
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="mt-1 text-[#06C7E8] hover:text-[#8175FF] font-semibold underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Log in instead
                </button>
              )}
            </div>
          </div>
        )}
        <div>
          <label
            htmlFor="register-full-name"
            className="block text-sm font-medium text-slate-200 mb-1.5"
          >
            Full Name
          </label>
          <input
            id="register-full-name"
            type="text"
            name="full_name"
            autoComplete="name"
            enterKeyHint="next"
            required
            placeholder="John Doe"
            value={form.full_name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#071329] text-white placeholder-slate-500 border border-slate-700 hover:border-slate-600 focus:outline-none focus:border-[#06C7E8] focus:ring-2 focus:ring-[#06C7E8]/25 text-base sm:text-sm transition-all"
          />
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="block text-sm font-medium text-slate-200 mb-1.5"
          >
            Email
          </label>
          <input
            id="register-email"
            type="email"
            name="email"
            autoComplete="username"
            spellCheck={false}
            autoCapitalize="none"
            enterKeyHint="next"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-[#071329] text-white placeholder-slate-500 border border-slate-700 hover:border-slate-600 focus:outline-none focus:border-[#06C7E8] focus:ring-2 focus:ring-[#06C7E8]/25 text-base sm:text-sm transition-all"
          />
        </div>

        <div className="pb-2">
          <label
            htmlFor="register-password"
            className="block text-sm font-medium text-slate-200 mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="new-password"
              enterKeyHint="done"
              required
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3 pr-11 rounded-xl bg-[#071329] text-white placeholder-slate-500 border border-slate-700 hover:border-slate-600 focus:outline-none focus:border-[#06C7E8] focus:ring-2 focus:ring-[#06C7E8]/25 text-base sm:text-sm transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-pressed={showPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-[#06C7E8] focus-visible:outline-2 focus-visible:outline-[#06C7E8] transition-colors cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={isRegistering}
          className="w-full bg-[#06C7E8] hover:bg-[#22d3ee] disabled:opacity-70 disabled:cursor-not-allowed text-[#071329] py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#06C7E8]/25 focus-visible:outline-2 focus-visible:outline-[#06C7E8] focus-visible:outline-offset-2 cursor-pointer"
        >
          {isRegistering ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Creating Account...
            </>
          ) : (
            "Register"
          )}
        </button>
      </form>

      <p className="text-center text-sm text-slate-400 mt-7">
        Already have an account?{" "}
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="text-[#06C7E8] hover:text-[#8175FF] font-semibold transition-colors cursor-pointer"
        >
          Sign in
        </button>
      </p>
    </AuthLayout>
  );
}

export default Register;