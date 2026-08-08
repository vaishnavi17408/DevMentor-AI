import { motion } from "framer-motion";
import {
  FaFileAlt,
  FaRobot,
  FaRoad,
  FaBriefcase,
  FaChartLine,
  FaUserGraduate,
} from "react-icons/fa";

const features = [
  {
    icon: <FaFileAlt />,
    title: "AI Resume Analyzer",
    description:
      "Upload your resume and receive ATS score, AI feedback, and personalized improvement suggestions.",
  },
  {
    icon: <FaRobot />,
    title: "AI Mock Interview",
    description:
      "Practice technical and HR interviews with AI and improve your confidence.",
  },
  {
    icon: <FaRoad />,
    title: "Learning Roadmap",
    description:
      "Get a personalized roadmap based on your career goals and current skills.",
  },
  {
    icon: <FaBriefcase />,
    title: "AI Job Match",
    description:
      "Compare your resume with job descriptions and discover missing skills.",
  },
  {
    icon: <FaChartLine />,
    title: "Progress Tracker",
    description:
      "Track resume score, interview performance, and your learning journey.",
  },
  {
    icon: <FaUserGraduate />,
    title: "AI Career Coach",
    description:
      "Ask career questions and receive personalized AI guidance for your future.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-slate-900 py-28 px-8"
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
          <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight">

            Everything You Need

            <br />

            <span className="text-cyan-400">
              To Get Placed
            </span>

          </h2>

          <p className="text-slate-400 mt-6 text-lg max-w-3xl mx-auto leading-8">

            DevMentor AI combines Resume Analysis,
            Mock Interviews,
            Career Roadmaps,
            Smart Job Matching
            and AI Career Guidance
            into one intelligent platform.

          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-slate-800/80 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/20 flex items-center justify-center text-cyan-400 text-3xl mb-6">

                {feature.icon}

              </div>

              <h3 className="text-2xl font-bold text-white mb-4">

                {feature.title}

              </h3>

              <p className="text-slate-400 leading-7">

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