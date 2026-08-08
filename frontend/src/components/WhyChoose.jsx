import { motion } from "framer-motion";
import {
  FaFileAlt,
  FaRoad,
  FaMicrophone,
  FaBriefcase,
  FaChartLine,
  FaRobot,
} from "react-icons/fa";

const features = [
  {
    icon: <FaFileAlt />,
    title: "AI Resume Analyzer",
    description:
      "Instant ATS score, resume feedback, keyword analysis and improvement suggestions.",
  },
  {
    icon: <FaRoad />,
    title: "Personalized Roadmap",
    description:
      "Receive a customized learning roadmap based on your skills and career goals.",
  },
  {
    icon: <FaMicrophone />,
    title: "Mock Interviews",
    description:
      "Practice technical and HR interviews with AI-powered interview sessions.",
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
      "Track your resume score, interview performance and placement readiness.",
  },
  {
    icon: <FaRobot />,
    title: "24/7 AI Career Coach",
    description:
      "Ask career questions anytime and receive personalized AI guidance instantly.",
  },
];

const stats = [
  {
    value: "95%",
    title: "Placement Ready",
  },
  {
    value: "1000+",
    title: "Students Guided",
  },
  {
    value: "24/7",
    title: "AI Support",
  },
  {
    value: "Instant",
    title: "Resume Analysis",
  },
];

function WhyChoose() {
  return (
    <section
  id="why-choose"
  className="relative overflow-hidden bg-slate-950 py-28 px-8"
>
      {/* Background Glow */}

      <div className="absolute -top-20 left-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[150px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-cyan-400 font-semibold uppercase tracking-widest">
            Why Choose Us
          </span>

          <h2 className="text-5xl lg:text-6xl font-black text-white mt-4">
            Why Choose
            <span className="text-cyan-400"> DevMentor AI?</span>
          </h2>

          <p className="text-slate-400 text-lg mt-6 max-w-3xl mx-auto leading-8">
            Everything an engineering student needs to become
            placement-ready — powered by Artificial Intelligence.
          </p>
        </motion.div>

        {/* Feature Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.1,
                duration: .6,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="bg-slate-800/70 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-3xl mb-6">

                {item.icon}

              </div>

              <h3 className="text-2xl font-bold text-white">

                {item.title}

              </h3>

              <p className="text-slate-400 leading-8 mt-4">

                {item.description}

              </p>

            </motion.div>

          ))}

        </div>

        {/* Statistics */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8 mt-24"
        >

          {stats.map((item, index) => (

            <div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-3xl py-10 text-center hover:border-cyan-400 transition duration-300"
            >

              <h2 className="text-5xl font-black text-cyan-400">

                {item.value}

              </h2>

              <p className="text-slate-400 mt-4 text-lg">

                {item.title}

              </p>

            </div>

          ))}

        </motion.div>

      </div>

    </section>
  );
}

export default WhyChoose;