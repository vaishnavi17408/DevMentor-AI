import { motion } from "framer-motion";
import {
  FaFileAlt,
  FaRobot,
  FaBriefcase,
  FaRoad,
} from "react-icons/fa";

const features = [
  {
    icon: <FaFileAlt />,
    title: "AI Resume Analyzer",
    description:
      "Get instant ATS scoring, skill extraction, and tailored AI feedback to strengthen your resume.",
  },
  {
    icon: <FaRobot />,
    title: "AI Mock Interviews",
    description:
      "Practice technical and HR questions by role and difficulty with structured AI evaluation.",
  },
  {
    icon: <FaBriefcase />,
    title: "Smart Job Match",
    description:
      "Compare your resume directly against job descriptions to pinpoint matched and missing skills.",
  },
  {
    icon: <FaRoad />,
    title: "Roadmap & AI Coach",
    description:
      "Follow a personalized learning roadmap, track progress, and ask the 24/7 AI Career Coach.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-slate-900 py-16 sm:py-20 px-6 lg:px-8"
    >
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            Core Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            Everything You Need{" "}
            <span className="text-cyan-400">To Get Placed</span>
          </h2>
          <p className="text-slate-400 mt-3 text-base sm:text-lg max-w-2xl mx-auto">
            Focused AI tools designed to take you from resume review to final interview.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-slate-800/75 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-6 hover:border-cyan-400/70 hover:shadow-xl hover:shadow-cyan-500/10 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl mb-4">
                {feature.icon}
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                {feature.title}
              </h3>

              <p className="text-sm text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;