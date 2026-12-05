import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getDashboard } from "../services/dashboardService";
import { logoutUser } from "../services/authService";
import {
  LayoutDashboard,
  User,
  FileText,
  Mic,
  Target,
  BarChart3,
  Briefcase,
  Bot,
  CheckCircle2,
  XCircle,
  Sparkles,
  LogOut,
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const data = await getDashboard();
      console.log("Dashboard:", data);
      setDashboard(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!dashboard) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-[#020617] text-[#F8FAFC]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#334155] border-t-[#2563EB] rounded-full animate-spin" />
          <p className="text-sm text-[#94A3B8]">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  const navItems = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/profile", label: "Profile", icon: User },
    { to: "/resume", label: "Resume", icon: FileText },
    { to: "/interview", label: "Mock Interview", icon: Mic },
    { to: "/roadmap", label: "Career Roadmap", icon: Target },
    { to: "/statistics", label: "Statistics", icon: BarChart3 },
    { to: "/job-match", label: "Job Match", icon: Briefcase },
    { to: "/career-coach", label: "AI Career Coach", icon: Bot },
  ];

  return (
    <div className="min-h-screen bg-[#020617] flex">

      {/* Sidebar */}
      <div className="hidden lg:flex lg:flex-col w-64 bg-[#111827]/80 backdrop-blur-sm border-r border-[#334155] px-6 py-8">

        <div className="flex items-center gap-2 mb-10 px-1">
          <div className="w-8 h-8 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB]">
            <Sparkles className="w-4 h-4" />
          </div>
          <h1 className="text-xl font-bold text-[#F8FAFC] tracking-tight">
            DevMentor AI
          </h1>
        </div>

        <ul className="space-y-1.5 flex-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <Link
                to={to}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1E293B] transition-colors duration-200"
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-[#334155]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors duration-200"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0">

        {/* Top Navigation */}
        <div className="sticky top-0 z-10 bg-[#020617]/80 backdrop-blur-md border-b border-[#334155] px-6 sm:px-10 py-4 flex items-center justify-between">
          <div className="lg:hidden flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB]">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="text-base font-bold text-[#F8FAFC]">DevMentor AI</span>
          </div>
          <div className="hidden lg:block">
            <p className="text-sm text-[#94A3B8]">Overview</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-[#2563EB]/10 border border-[#334155] flex items-center justify-center text-sm font-semibold text-[#2563EB]">
              {dashboard.full_name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#94A3B8] hover:text-red-400 hover:bg-red-500/10 border border-[#334155] hover:border-red-500/30 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10">

          {/* Welcome */}
          <div className="mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
              Welcome, {dashboard.full_name}
            </h1>
            <p className="text-[#94A3B8] mt-2 text-sm sm:text-base">
              {dashboard.email}
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

            <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200">
              <h3 className="text-[#94A3B8] text-sm font-medium mb-3">
                Resume Score
              </h3>
              <p className="text-3xl font-bold text-[#F8FAFC]">
                {dashboard.resume_score}%
              </p>
            </div>

            <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200">
              <h3 className="text-[#94A3B8] text-sm font-medium mb-3">
                Profile Completion
              </h3>
              <p className="text-3xl font-bold text-[#F8FAFC]">
                {dashboard.profile_completion}%
              </p>
            </div>

            <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200">
              <h3 className="text-[#94A3B8] text-sm font-medium mb-3">
                Resume Uploaded
              </h3>
              <p className="text-lg font-semibold flex items-center gap-2">
                {dashboard.resume_uploaded ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-[#F8FAFC]">Yes</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-red-400" />
                    <span className="text-[#F8FAFC]">No</span>
                  </>
                )}
              </p>
            </div>

            <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 shadow-lg shadow-black/20 hover:border-[#2563EB] transition-colors duration-200">
              <h3 className="text-[#94A3B8] text-sm font-medium mb-3">
                Total Skills
              </h3>
              <p className="text-3xl font-bold text-[#F8FAFC]">
                {dashboard.total_skills}
              </p>
            </div>

          </div>

          {/* Skills */}
          <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 sm:p-8 shadow-lg shadow-black/20 mb-10">

            <h2 className="text-lg font-semibold text-[#F8FAFC] mb-5">
              Skills Detected
            </h2>

            <div className="flex flex-wrap gap-2.5">

              {dashboard.skills_found.length > 0 ? (

                dashboard.skills_found.map((skill, index) => (

                  <span
                    key={index}
                    className="bg-[#2563EB]/10 border border-[#2563EB]/30 px-4 py-1.5 rounded-full text-[#93C5FD] text-sm font-medium"
                  >
                    {skill}
                  </span>

                ))

              ) : (

                <p className="text-[#94A3B8] text-sm">
                  No skills detected.
                </p>

              )}

            </div>

          </div>

          {/* Quick Actions */}
          <div className="bg-[#111827] border border-[#334155] rounded-xl p-6 sm:p-8 shadow-lg shadow-black/20">

            <h2 className="text-lg font-semibold text-[#F8FAFC] mb-6">
              Quick Actions
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">

              <Link
                to="/resume"
                className="flex flex-col items-center justify-center gap-2.5 bg-[#0B1220] border border-[#334155] hover:border-[#2563EB] text-[#F8FAFC] p-5 rounded-xl text-center font-medium text-sm transition-colors duration-200"
              >
                <FileText className="w-5 h-5 text-[#2563EB]" />
                Resume
              </Link>

              <Link
                to="/interview"
                className="flex flex-col items-center justify-center gap-2.5 bg-[#0B1220] border border-[#334155] hover:border-[#2563EB] text-[#F8FAFC] p-5 rounded-xl text-center font-medium text-sm transition-colors duration-200"
              >
                <Mic className="w-5 h-5 text-[#2563EB]" />
                Interview
              </Link>

              <Link
                to="/roadmap"
                className="flex flex-col items-center justify-center gap-2.5 bg-[#0B1220] border border-[#334155] hover:border-[#2563EB] text-[#F8FAFC] p-5 rounded-xl text-center font-medium text-sm transition-colors duration-200"
              >
                <Target className="w-5 h-5 text-[#2563EB]" />
                Roadmap
              </Link>

              <Link
                to="/statistics"
                className="flex flex-col items-center justify-center gap-2.5 bg-[#0B1220] border border-[#334155] hover:border-[#2563EB] text-[#F8FAFC] p-5 rounded-xl text-center font-medium text-sm transition-colors duration-200"
              >
                <BarChart3 className="w-5 h-5 text-[#2563EB]" />
                Statistics
              </Link>

              <Link
                to="/career-coach"
                className="flex flex-col items-center justify-center gap-2.5 bg-[#0B1220] border border-[#334155] hover:border-[#2563EB] text-[#F8FAFC] p-5 rounded-xl text-center font-medium text-sm transition-colors duration-200"
              >
                <Bot className="w-5 h-5 text-[#2563EB]" />
                AI Career Coach
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;