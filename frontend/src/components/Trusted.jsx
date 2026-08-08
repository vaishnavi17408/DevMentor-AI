import { motion } from "framer-motion";
import {
  FaUniversity,
  FaGraduationCap,
  FaRobot,
  FaBriefcase,
} from "react-icons/fa";

const trustedItems = [
  {
    icon: <FaUniversity size={42} />,
    title: "SPPU",
    subtitle: "Savitribai Phule Pune University",
  },
  {
    icon: <FaGraduationCap size={42} />,
    title: "MCOERC",
    subtitle: "Engineering College",
  },
  {
    icon: <FaRobot size={42} />,
    title: "1000+",
    subtitle: "Engineering Students",
  },
  {
    icon: <FaBriefcase size={42} />,
    title: "Placement",
    subtitle: "Career Ready",
  },
];

function Trusted() {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -top-20 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px]"></div>

      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-[120px]"></div>

      <div className="relative max-w-7xl mx-auto px-8">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-4xl font-bold text-white mb-4"
        >
          Trusted by
          <span className="text-cyan-400">
            {" "}Engineering Students
          </span>
        </motion.h2>

        <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
          Helping students build better resumes, crack interviews,
          and become placement ready with AI.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {trustedItems.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -10,
                scale: 1.05,
              }}
              transition={{
                duration: 0.3,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20 transition-all"
            >

              <div className="flex justify-center text-cyan-400 mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="text-slate-400 mt-3">
                {item.subtitle}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Trusted;