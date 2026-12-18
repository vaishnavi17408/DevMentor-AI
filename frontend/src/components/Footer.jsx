import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/images/devmentor-icon.png.png"
                alt="DevMentor AI logo"
                className="w-9 h-9 object-contain flex-shrink-0"
              />
              <span className="text-xl font-extrabold tracking-tight text-white">
                Dev<span className="text-cyan-400">Mentor</span> AI
              </span>
            </Link>
            <p className="text-slate-400 text-sm mt-2">
              AI-Powered Career Coach for Software Developers.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-400"
          >
            <a href="#home" className="hover:text-cyan-400 transition">
              Home
            </a>
            <a href="#features" className="hover:text-cyan-400 transition">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-cyan-400 transition">
              How It Works
            </a>
            <Link to="/login" className="hover:text-cyan-400 transition">
              Login
            </Link>
            <Link to="/register" className="hover:text-cyan-400 transition">
              Get Started
            </Link>
          </nav>
        </div>

        <div className="border-t border-slate-800/80 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs sm:text-sm text-slate-500">
          <p>© 2026 DevMentor AI. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <FaHeart className="text-red-500 text-xs" /> by Team DevMentor AI
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;