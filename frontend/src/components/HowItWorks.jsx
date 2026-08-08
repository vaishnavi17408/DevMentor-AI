import { motion } from "framer-motion";
import {
  FaUpload,
  FaBrain,
  FaChartLine,
  FaRocket,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaUpload />,
    title: "Upload Resume",
    description:
      "Upload your resume securely and let DevMentor AI understand your profile.",
  },
  {
    icon: <FaBrain />,
    title: "AI Analysis",
    description:
      "Receive ATS score, resume feedback, skill gap analysis and AI recommendations.",
  },
  {
    icon: <FaChartLine />,
    title: "Personalized Report",
    description:
      "Get career roadmap, recommended skills, job matches and interview preparation plan.",
  },
  {
    icon: <FaRocket />,
    title: "Placement Ready",
    description:
      "Improve continuously with AI coaching, mock interviews and progress tracking.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative flex flex-col items-center bg-slate-900 border border-slate-700 rounded-3xl p-8 text-center min-h-[360px] hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px]"></div>

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-white">

            Simple Process

            <br />

            <span className="text-cyan-400">
              To Become Placement Ready
            </span>

          </h2>

          <p className="mt-6 text-lg text-slate-400 max-w-3xl mx-auto leading-8">

            Just four simple steps to analyze your resume,
            improve your skills,
            practice interviews
            and achieve your dream placement.

          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

          {steps.map((step, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.15,
                duration: 0.5,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="relative bg-slate-900 border border-slate-700 rounded-3xl p-8 text-center min-h-[340px] hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300"
            >

              {/* Step Number */}

              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white text-xl font-bold shadow-xl">

                {index + 1}

              </div>

              {/* Connecting Line */}

              {index !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-full w-8 h-[2px] bg-cyan-500/30"></div>
              )}

              {/* Icon */}

              <div className="w-20 h-20 mt-8 mb-8 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-4xl shadow-lg shadow-cyan-500/10">
                {step.icon}

              </div>

              {/* Title */}

              <h3 className="text-2xl font-bold text-white mb-4">

                {step.title}

              </h3>

              {/* Description */}

              <p className="text-slate-400 leading-7">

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