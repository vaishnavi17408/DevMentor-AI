import { Link } from "react-router-dom";
import { ArrowLeft, FileSearch, MessageSquareText, Video } from "lucide-react";

const FEATURES = [
  {
    icon: FileSearch,
    title: "AI Resume Analyzer",
    description: "Improve your ATS score using AI-powered resume analysis.",
    accent: "cyan",
  },
  {
    icon: MessageSquareText,
    title: "AI Career Coach",
    description: "Get personalized interview preparation and career guidance.",
    accent: "purple",
  },
  {
    icon: Video,
    title: "Mock Interviews",
    description: "Practice AI-powered technical & HR interviews before drives.",
    accent: "cyan",
  },
];

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="relative min-h-screen bg-[#071329] text-white flex flex-col lg:flex-row overflow-hidden">
      {/* Ambient Brand Glows */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#06C7E8]/15 blur-[160px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#8175FF]/15 blur-[160px]"
        aria-hidden="true"
      />

      {/* Subtle Tech Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px]"
        aria-hidden="true"
      />

      {/* LEFT: Brand Showcase (Desktop) */}
      <aside className="relative hidden lg:flex lg:w-1/2 flex-col justify-between px-12 xl:px-16 py-12 border-r border-slate-800/80">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#06C7E8] transition-colors mb-10 focus-visible:outline-2 focus-visible:outline-[#06C7E8] focus-visible:outline-offset-4 rounded"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="max-w-md">
            <Link
              to="/"
              className="inline-flex items-center gap-3 mb-4 focus-visible:outline-2 focus-visible:outline-[#06C7E8] focus-visible:outline-offset-4 rounded-xl"
            >
              <img
                src="/images/devmentor-icon.png.png"
                alt="DevMentor AI logo"
                className="w-11 h-11 object-contain flex-shrink-0"
              />
              <span className="text-3xl font-extrabold tracking-tight text-white">
                Dev<span className="text-[#06C7E8]">Mentor</span> AI
              </span>
            </Link>

            <p className="text-base text-slate-400 mb-10 leading-relaxed">
              AI-Powered Developer Career Coach — analyze resumes, practice
              interviews, and build a focused career roadmap.
            </p>

            <div className="flex flex-col gap-4">
              {FEATURES.map(({ icon: Icon, title: featTitle, description, accent }) => {
                const isPurple = accent === "purple";
                return (
                  <div
                    key={featTitle}
                    className="flex items-start gap-4 p-4 rounded-2xl border border-slate-800 bg-[#0B1A36]/75 backdrop-blur-md shadow-lg shadow-black/20 hover:border-[#06C7E8]/50 transition-colors duration-200"
                  >
                    <div
                      className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center border ${
                        isPurple
                          ? "bg-[#8175FF]/15 border-[#8175FF]/30 text-[#8175FF]"
                          : "bg-[#06C7E8]/15 border-[#06C7E8]/30 text-[#06C7E8]"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white mb-1">
                        {featTitle}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        {description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          © 2026 DevMentor AI. Built for software developers.
        </p>
      </aside>

      {/* RIGHT: Authentication Form Container */}
      <main className="relative flex-1 flex flex-col items-center justify-center px-5 py-10 sm:px-8">
        {/* Mobile & Tablet Brand Header */}
        <div className="lg:hidden flex flex-col items-center text-center mb-7">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 mb-2 focus-visible:outline-2 focus-visible:outline-[#06C7E8] focus-visible:outline-offset-4 rounded-xl"
          >
            <img
              src="/images/devmentor-icon.png.png"
              alt="DevMentor AI logo"
              className="w-9 h-9 object-contain flex-shrink-0"
            />
            <span className="text-2xl font-extrabold tracking-tight text-white">
              Dev<span className="text-[#06C7E8]">Mentor</span> AI
            </span>
          </Link>
          <p className="text-xs sm:text-sm text-slate-400">
            AI-Powered Developer Career Coach
          </p>
        </div>

        <div className="relative w-full max-w-md bg-[#0B1A36]/90 backdrop-blur-xl border border-slate-700/70 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden">
          <div
            className="h-1 w-full bg-gradient-to-r from-[#06C7E8] via-[#38BDF8] to-[#8175FF]"
            aria-hidden="true"
          />

          <div className="p-6 sm:p-9">
            <div className="mb-7">
              <h1 className="text-2xl font-bold text-white tracking-tight">
                {title}
              </h1>
              <p className="text-sm text-slate-400 mt-1.5">{subtitle}</p>
            </div>

            {children}
          </div>
        </div>

        <Link
          to="/"
          className="lg:hidden inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#06C7E8] mt-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home
        </Link>
      </main>
    </div>
  );
}

export default AuthLayout;
