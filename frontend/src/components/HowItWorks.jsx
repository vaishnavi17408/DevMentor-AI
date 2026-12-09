import { motion } from "framer-motion";
import {
  FaUpload,
  FaBrain,
  FaRoute,
  FaRocket,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaUpload />,
    title: "Upload Resume",
    description: "Upload your PDF resume so DevMentor AI can parse your skills and background.",
  },
  {
    icon: <FaBrain />,
    title: "Get AI Analysis",
    description: "View your ATS score, skill gaps, and targeted improvement recommendations.",
  },
  {
    icon: <FaRoute />,
    title: "Follow Roadmap",
    description: "Work through curated learning milestones matched to your target developer role.",
  },
  {
    icon: <FaRocket />,
    title: "Practice & Apply",
    description: "Sharpen answers with AI mock interviews and track your readiness over time.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-slate-950 py-16 sm:py-20 px-6 lg:px-8"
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
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mt-2">
            Four Simple Steps to{" "}
            <span className="text-cyan-400">Placement Readiness</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              viewport={{ once: true }}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400/60 transition-colors duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-lg">
                  {step.icon}
                </div>
                <span className="text-xs font-bold tracking-wider text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full">
                  Step 0{index + 1}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                {step.title}
              </h3>

              <p className="text-sm text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;