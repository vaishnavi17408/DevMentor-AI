import { motion } from "framer-motion";
import {
  FaFileAlt,
  FaChartLine,
  FaBriefcase,
  FaUserGraduate,
} from "react-icons/fa";

const progress = [
  {
    title: "Resume Score",
    score: "92%",
    color: "from-green-400 to-cyan-400",
    width: "92%",
    text: "text-green-400",
  },
  {
    title: "ATS Score",
    score: "88%",
    color: "from-yellow-400 to-orange-400",
    width: "88%",
    text: "text-yellow-400",
  },
  {
    title: "Interview Score",
    score: "84%",
    color: "from-pink-400 to-red-400",
    width: "84%",
    text: "text-pink-400",
  },
  {
    title: "Job Match",
    score: "91%",
    color: "from-cyan-400 to-blue-400",
    width: "91%",
    text: "text-cyan-400",
  },
];

const cards = [
  {
    icon: <FaFileAlt />,
    title: "Resume",
    subtitle: "AI Resume Analyzer",
    color: "text-cyan-400",
    border: "hover:border-cyan-400",
  },
  {
    icon: <FaChartLine />,
    title: "Progress",
    subtitle: "Skill Tracker",
    color: "text-green-400",
    border: "hover:border-green-400",
  },
  {
    icon: <FaBriefcase />,
    title: "Job Match",
    subtitle: "AI Recommendation",
    color: "text-pink-400",
    border: "hover:border-pink-400",
  },
  {
    icon: <FaUserGraduate />,
    title: "Interview",
    subtitle: "Mock Practice",
    color: "text-yellow-400",
    border: "hover:border-yellow-400",
  },
];

function DashboardPreview() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-28 px-5 sm:px-6 lg:px-8">

      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[150px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white">

            Your Personal

            <br />

            <span className="text-cyan-400">
              AI Dashboard
            </span>

          </h2>

          <p className="text-slate-400 mt-6 text-lg max-w-3xl mx-auto">

            Track your resume performance, ATS score,
            interview readiness and placement progress
            from one intelligent dashboard.

          </p>

        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-2xl p-6 sm:p-8"
          >

            <div className="flex justify-between items-center mb-10">

              <h3 className="text-3xl font-bold text-cyan-400">
                Performance
              </h3>

              <span className="px-4 py-2 rounded-full bg-green-500/20 text-green-400 text-sm">

                ● Placement Ready

              </span>

            </div>

            <div className="space-y-8">

              {progress.map((item) => (

                <div key={item.title}>

                  <div className="flex justify-between mb-3">

                    <span className="text-white">
                      {item.title}
                    </span>

                    <span className={`${item.text} font-bold`}>
                      {item.score}
                    </span>

                  </div>

                  <div className="w-full h-3 bg-slate-700 rounded-full">

                    <div
                      className={`h-3 rounded-full bg-gradient-to-r ${item.color}`}
                      style={{
                        width: item.width,
                      }}
                    ></div>

                  </div>

                </div>

              ))}

            </div>

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 auto-rows-fr gap-6"
          >

            {cards.map((card, index) => (

              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.04,
                }}
                className={`h-full bg-slate-800/80 backdrop-blur-xl rounded-3xl border border-slate-700 p-8 transition-all duration-300 ${card.border} hover:shadow-xl hover:shadow-cyan-500/20`}
              >

                <div className="w-16 h-16 rounded-2xl bg-slate-700 flex items-center justify-center mb-6">

                  <div className={`${card.color} text-3xl`}>

                    {card.icon}

                  </div>

                </div>

                <h4 className="text-2xl font-bold text-white">

                  {card.title}

                </h4>

                <p className="text-slate-400 mt-3">

                  {card.subtitle}

                </p>

              </motion.div>

            ))}

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default DashboardPreview;
