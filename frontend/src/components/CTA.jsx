import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaRocket } from "react-icons/fa";

function CTA() {
  const navigate = useNavigate();
  const isAuthenticated = Boolean(localStorage.getItem("token"));

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-slate-900 py-14 sm:py-16 px-6 lg:px-8"
    >
      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-slate-800/90 via-slate-900 to-slate-800/90 border border-slate-700/80 rounded-2xl p-8 sm:p-12 text-center shadow-2xl"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            Ready to Accelerate Your{" "}
            <span className="text-cyan-400">Developer Career?</span>
          </h2>

          <p className="text-slate-400 text-base sm:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
            Create your free DevMentor AI account to analyze your resume,
            practice AI mock interviews, and build a focused career roadmap.
          </p>

          <div className="mt-8 flex justify-center">
            <motion.button
              onClick={() => navigate(isAuthenticated ? "/dashboard" : "/register")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-cyan-500/25 transition cursor-pointer"
            >
              <FaRocket className="text-sm" />
              {isAuthenticated ? "Go to Dashboard" : "Get Started Free"}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTA;