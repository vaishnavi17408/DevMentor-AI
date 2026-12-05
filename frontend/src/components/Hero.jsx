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
  FaBullseye,
} from "react-icons/fa";

/* ---------- Hero buttons ---------- */

function HeroButtons({ onGetStarted, onWatchDemo }) {
  return (
    <div className="flex flex-col sm:flex-row gap-5 mt-10 justify-center lg:justify-start">
      <motion.button
        onClick={onGetStarted}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-3 px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold shadow-2xl shadow-cyan-500/30 transition-colors duration-300"
      >
        <FaRocket />
        Get Started Free
      </motion.button>

      <motion.button
        onClick={onWatchDemo}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="flex items-center gap-3 px-8 py-4 rounded-xl border border-slate-600 hover:border-cyan-400 hover:bg-slate-800/60 text-slate-200 font-medium transition-all duration-300"
      >
        <FaPlayCircle />
        Watch Demo
      </motion.button>
    </div>
  );
}

/* ---------- Hero stats ---------- */

const STATS = [
  { value: "1000+", label: "Students", color: "text-cyan-400" },
  { value: "500+", label: "AI Resume Reviews", color: "text-green-400" },
  { value: "100+", label: "Partner Companies", color: "text-purple-400" },
  { value: "95%", label: "Placement Ready", color: "text-pink-400" },
];

const statContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.4 } },
};

const statItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function HeroStats() {
  return (
    <motion.div
      variants={statContainer}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 xl:gap-20 items-center text-center lg:text-left"
    >
      {STATS.map(({ value, label, color }) => (
        <motion.div key={label} variants={statItem}>
          <h2 className={`text-4xl lg:text-5xl font-black ${color}`}>{value}</h2>
          <p className="text-slate-400 mt-2 text-sm">{label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ---------- Floating badges ---------- */

const BADGES = [
  { label: "AI Resume", icon: FaRobot, className: "-top-6 -left-8", delay: 0 },
  { label: "ATS", icon: FaBullseye, className: "-top-6 -right-8", delay: 0.6 },
  { label: "Jobs", icon: FaBriefcase, className: "-bottom-6 -left-8", delay: 1.2 },
  { label: "Placement", icon: FaRocket, className: "-bottom-6 -right-8", delay: 1.8 },
];

function FloatingBadges() {
  return (
    <>
      {BADGES.map(({ label, icon: Icon, className, delay }) => (
        <motion.div
          key={label}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 4, delay, repeat: Infinity, ease: "easeInOut" }}
          className={`hidden md:flex absolute ${className} items-center gap-2 px-4 py-2 rounded-full bg-slate-800/90 backdrop-blur-md border border-slate-700 shadow-lg shadow-black/30 text-sm text-slate-200 z-10`}
        >
          <Icon className="text-cyan-400" />
          {label}
        </motion.div>
      ))}
    </>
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
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative w-full lg:w-auto mt-12 lg:mt-0"
    >
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-2xl shadow-black/40 p-8"
      >
        <FloatingBadges />

        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-cyan-400">Dashboard Preview</h2>
          <span className="px-4 py-1.5 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
            ● Placement Ready
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {CARDS.map(({ title, score, color, bar }) => (
            <motion.div
              key={title}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-700/70 rounded-2xl p-5"
            >
              <p className="text-slate-300 text-sm">{title}</p>
              <h3 className={`text-4xl font-black mt-1 ${color}`}>{score}%</h3>
              <div className="mt-4 w-full bg-slate-600 rounded-full h-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${score}%` }}
                  transition={{ duration: 1, delay: 0.4 }}
                  className={`h-2 rounded-full ${bar}`}
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 bg-slate-700/70 rounded-2xl p-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 text-slate-200">
              <FaUserGraduate className="text-cyan-400 text-lg" />
              <span className="text-sm">Career Progress</span>
            </div>
            <span className="text-green-400 font-semibold text-sm">Excellent</span>
          </div>

          <div className="mt-5 space-y-2">
            {ACTIVITY.map((label) => (
              <div key={label} className="flex items-center gap-2 text-sm text-slate-400">
                <FaCheckCircle className="text-green-400 text-xs" />
                {label}
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-between text-xs text-slate-500 border-t border-slate-600 pt-4">
            <div className="flex items-center gap-2">
              <FaFileAlt />
              Resume Ready
            </div>
            <div className="flex items-center gap-2">
              <FaBriefcase />
              Interview Ready
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Hero section ---------- */

function Hero() {
  const navigate = useNavigate();

  const handleGetStarted = () => navigate("/register");
  const handleWatchDemo = () => {
    const el = document.getElementById("features");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex items-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950"
    >
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500 rounded-full blur-[180px] opacity-20" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-purple-500 rounded-full blur-[180px] opacity-20" />

      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 sm:gap-14 md:gap-16 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 mb-8 text-sm mx-auto lg:mx-0"
            >
              ✨ Trusted by 1000+ Engineering Students
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-white"
            >
              Build Resume.
              <br />
              Crack Interviews.
              <br />
              Get Your{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                Dream Job.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-8 text-lg lg:text-xl text-slate-400 leading-8 lg:leading-9 max-w-xl mx-auto lg:mx-0"
            >
              Analyze your resume with AI, practice mock interviews, discover
              personalized career roadmaps, and become placement-ready — all
              from one intelligent platform.
            </motion.p>

            <HeroButtons onGetStarted={handleGetStarted} onWatchDemo={handleWatchDemo} />
            <HeroStats />
          </motion.div>

          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}

export default Hero;
