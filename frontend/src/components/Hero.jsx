import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  FaRocket,
  FaPlayCircle,
  FaUserGraduate,
  FaFileAlt,
  FaBriefcase,
  FaCheckCircle,
  FaRobot,
} from "react-icons/fa";

/* ---------- Hero buttons ---------- */

function HeroButtons({ onGetStarted, onExploreFeatures }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3.5 mt-7 justify-center lg:justify-start">
      <motion.button
        onClick={onGetStarted}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold shadow-lg shadow-cyan-500/25 transition-colors duration-200 cursor-pointer"
      >
        <FaRocket className="text-sm" />
        Get Started Free
      </motion.button>

      <motion.button
        onClick={onExploreFeatures}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border border-slate-700 hover:border-cyan-400 hover:bg-slate-800/60 text-slate-200 font-medium transition-all duration-200 cursor-pointer"
      >
        <FaPlayCircle className="text-sm text-cyan-400" />
        Explore Features
      </motion.button>
    </div>
  );
}

/* ---------- Core capability highlights ---------- */

const HIGHLIGHTS = [
  "ATS Resume Scoring",
  "AI Mock Interviews",
  "Skill Gap & Roadmaps",
];

function HeroHighlights() {
  return (
    <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm text-slate-400">
      {HIGHLIGHTS.map((item) => (
        <span key={item} className="inline-flex items-center gap-2">
          <FaCheckCircle className="text-cyan-400 text-xs shrink-0" />
          {item}
        </span>
      ))}
    </div>
  );
}

/* ---------- Dashboard preview ---------- */

const CARDS = [
  { title: "Resume Score", score: 92, color: "text-green-400", bar: "bg-green-400" },
  { title: "ATS Score", score: 88, color: "text-yellow-400", bar: "bg-yellow-400" },
  { title: "Interview Score", score: 84, color: "text-pink-400", bar: "bg-pink-400" },
  { title: "Job Match", score: 91, color: "text-cyan-400", bar: "bg-cyan-400" },
];

const ACTIVITY = ["Resume Uploaded", "AI Analysis Completed", "Interview Ready"];

function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="relative w-full"
    >
      <div className="relative bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-700/80 shadow-2xl shadow-black/40 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <FaRobot className="text-cyan-400 text-lg" />
            <h2 className="text-lg sm:text-xl font-bold text-white">
              Dashboard Preview
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-medium">
            Sample Workspace
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {CARDS.map(({ title, score, color, bar }) => (
            <div
              key={title}
              className="bg-slate-900/70 border border-slate-700/60 rounded-xl p-4"
            >
              <p className="text-slate-400 text-xs sm:text-sm">{title}</p>
              <h3 className={`text-2xl sm:text-3xl font-black mt-1 ${color}`}>
                {score}%
              </h3>
              <div className="mt-3 w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${score}%` }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className={`h-1.5 rounded-full ${bar}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 bg-slate-900/70 border border-slate-700/60 rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2 text-slate-200 text-sm font-medium">
              <FaUserGraduate className="text-cyan-400" />
              <span>Workflow Snapshot</span>
            </div>
            <span className="text-emerald-400 font-medium text-xs">Active</span>
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-400">
            {ACTIVITY.map((label) => (
              <div key={label} className="flex items-center gap-1.5">
                <FaCheckCircle className="text-emerald-400 shrink-0" />
                {label}
              </div>
            ))}
          </div>

          <div className="mt-3.5 flex justify-between text-xs text-slate-500 border-t border-slate-800 pt-3">
            <div className="flex items-center gap-1.5">
              <FaFileAlt />
              Resume &amp; ATS Report
            </div>
            <div className="flex items-center gap-1.5">
              <FaBriefcase />
              Role Skill Match
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------- Hero section ---------- */

function Hero() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate(localStorage.getItem("token") ? "/dashboard" : "/register");
  };

  const handleExploreFeatures = () => {
    const el = document.getElementById("features");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500 rounded-full blur-[160px] opacity-15 pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500 rounded-full blur-[160px] opacity-15 pointer-events-none" />

      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 mb-5 text-xs sm:text-sm font-medium">
              <FaRobot className="text-cyan-400" />
              AI-Powered Developer Career Coach
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight text-white">
              Build Resume.
              <br />
              Crack Interviews.
              <br />
              Land Your{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Dream Job.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Analyze your resume with AI, practice mock interviews, match skills
              against real job roles, and follow a personalized roadmap from one
              clean workspace.
            </p>

            <HeroButtons
              onGetStarted={handleGetStarted}
              onExploreFeatures={handleExploreFeatures}
            />
            <HeroHighlights />
          </motion.div>

          <div className="lg:col-span-6">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
