import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaRocket, FaArrowRight } from "react-icons/fa";

function CTA() {
  const navigate = useNavigate();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-900 py-28 px-8"
    >
      {/* Background Glow */}
      <div className="absolute -top-20 left-0 w-96 h-96 bg-cyan-500/20 blur-[180px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 blur-[180px] rounded-full"></div>

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-14 text-center shadow-2xl"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-medium mb-6">
            🚀 Start Your Placement Journey Today
          </span>

          <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight">
            Ready To Become
            <br />
            <span className="text-cyan-400">
              Placement Ready?
            </span>
          </h2>

          <p className="text-slate-400 text-lg mt-8 max-w-3xl mx-auto leading-8">
            Join thousands of engineering students using{" "}
            <span className="text-cyan-400 font-semibold">
              DevMentor AI
            </span>{" "}
            to build ATS-friendly resumes, practice interviews,
            receive AI-powered career guidance and land their dream jobs.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-12">
            <motion.button
              onClick={() => navigate("/register")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-8 py-4 rounded-xl shadow-xl shadow-cyan-500/30 transition cursor-pointer"
            >
              <FaRocket />
              Get Started Free
            </motion.button>

            <motion.button
              onClick={() => {
                const el = document.getElementById("features");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-3 border border-slate-600 hover:border-cyan-400 hover:bg-slate-800 text-white px-8 py-4 rounded-xl transition cursor-pointer"
            >
              Learn More
              <FaArrowRight />
            </motion.button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div>
              <h3 className="text-4xl font-black text-cyan-400">
                1000+
              </h3>
              <p className="text-slate-400 mt-2">
                Students Guided
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-green-400">
                95%
              </h3>
              <p className="text-slate-400 mt-2">
                Placement Ready
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-pink-400">
                24/7
              </h3>
              <p className="text-slate-400 mt-2">
                AI Career Coach
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTA;