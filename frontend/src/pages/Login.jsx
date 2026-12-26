import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { AlertCircle, Eye, EyeOff, Loader2 } from "lucide-react";
import AuthLayout from "../components/AuthLayout";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    if (errorMsg) setErrorMsg("");
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async () => {
    const normalizedEmail = form.email.trim().toLowerCase();
    try {
      const response = await loginUser({
        email: normalizedEmail,
        password: form.password,
      });

      // Save JWT Token
      localStorage.setItem("token", response.access_token);

      // Save normalized Email
      localStorage.setItem("email", response.user?.email || normalizedEmail);

      alert("Login Successful ✅");

      navigate("/dashboard");

    } catch (error) {
      if (!error.response) {
        setErrorMsg("Unable to reach the server. Please check your connection and try again.");
      } else if (error.response.status === 401) {
        setErrorMsg("Invalid email or password. Please check your credentials and try again.");
      } else if (error.response.status >= 500) {
        setErrorMsg("A server error occurred while signing in. Please try again later.");
      } else {
        setErrorMsg(
          error.response.data?.message ||
            error.response.data?.detail ||
            "Sign in failed. Please try again."
        );
      }
    }
  };

  const handleLoginClick = async () => {
    if (isLoggingIn) return;
    setErrorMsg("");
    setIsLoggingIn(true);
    try {
      await handleLogin();
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLoginClick();
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to continue your developer career journey."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {errorMsg && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 text-sm"
          >
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <p className="leading-snug">{errorMsg}</p>
          </div>
        )}
        <div>
          <label
            htmlFor="login-email"
            className="block text-sm font-medium text-slate-200 mb-1.5"
          >
            Email
          </label>
          <input
            id="login-email"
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

        <div>
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-slate-200 mb-1.5"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              enterKeyHint="done"
              required
              placeholder="Enter your password"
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

        <div className="flex items-center justify-between pt-0.5">
          <label
            htmlFor="remember-me"
            className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer select-none"
          >
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={() => setRememberMe((prev) => !prev)}
              className="w-4 h-4 rounded border-slate-700 bg-[#071329] accent-[#06C7E8] focus-visible:outline-2 focus-visible:outline-[#06C7E8] cursor-pointer"
            />
            Remember me
          </label>
          <button
            type="button"
            className="text-sm text-[#06C7E8] hover:text-[#8175FF] transition-colors cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={isLoggingIn}
          className="w-full bg-[#06C7E8] hover:bg-[#22d3ee] disabled:opacity-70 disabled:cursor-not-allowed text-[#071329] py-3 rounded-xl font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#06C7E8]/25 focus-visible:outline-2 focus-visible:outline-[#06C7E8] focus-visible:outline-offset-2 cursor-pointer"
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
      </form>

      <p className="text-center text-sm text-slate-400 mt-7">
        Don&apos;t have an account?{" "}
        <button
          type="button"
          onClick={() => navigate("/register")}
          className="text-[#06C7E8] hover:text-[#8175FF] font-semibold transition-colors cursor-pointer"
        >
          Register
        </button>
      </p>
    </AuthLayout>
  );
}

export default Login;