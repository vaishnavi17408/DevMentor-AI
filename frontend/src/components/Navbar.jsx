import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaRobot } from "react-icons/fa";
import {
  FiHome,
  FiGrid,
  FiLayers,
  FiStar,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";

const NAV_ITEMS = [
  { label: "Home", icon: FiHome, href: "#home" },
  { label: "Features", icon: FiGrid, href: "#features" },
  { label: "How It Works", icon: FiLayers, href: "#how-it-works" },
  { label: "Why Choose", icon: FiStar, href: "#why-choose" },
  { label: "Contact", icon: FiMail, href: "#contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the viewport grows back to desktop size
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener("resize", onResize);

    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between px-8 lg:px-10 xl:px-12 py-4">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-3 flex-shrink-0 whitespace-nowrap"
        >
          <div className="bg-cyan-500 p-3 rounded-xl shadow-lg shadow-cyan-500/30">
            <FaRobot className="text-white text-lg" />
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white whitespace-nowrap">
            Dev<span className="text-cyan-400">Mentor</span> AI
          </h1>
        </Link>

        {/* Navigation */}

        <ul className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-slate-300">
          {NAV_ITEMS.map(({ label, icon: Icon, href }) => (
            <li key={label}>
              <a
                href={href}
                className="flex items-center gap-2 hover:text-cyan-400 transition duration-300"
              >
                <Icon className="text-base" />
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Buttons */}

        <div className="hidden lg:flex items-center gap-3 flex-shrink-0">

          {localStorage.getItem("token") ? (
            <Link
              to="/dashboard"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-2 rounded-xl shadow-lg shadow-cyan-500/30 transition"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm rounded-lg text-slate-300 hover:text-cyan-400 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-5 py-2 text-sm rounded-xl border border-slate-600 hover:border-cyan-400 hover:text-cyan-400 transition"
              >
                Register
              </Link>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                <Link
                  to="/register"
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-2 rounded-xl shadow-lg shadow-cyan-500/30 transition"
                >
                  Get Started
                </Link>
              </motion.div>
            </>
          )}

        </div>

        {/* Hamburger toggle (mobile / tablet) */}

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="lg:hidden flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-cyan-400 transition flex-shrink-0"
        >
          {menuOpen ? (
            <FiX className="text-2xl" />
          ) : (
            <FiMenu className="text-2xl" />
          )}
        </button>

      </div>

      {/* Mobile slide-down menu */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 shadow-lg shadow-black/20"
          >
            <ul className="flex flex-col gap-1 px-8 py-6 text-[15px] font-medium text-slate-300">
              {NAV_ITEMS.map(({ label, icon: Icon, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={closeMenu}
                    className="flex items-center gap-3 py-3 hover:text-cyan-400 transition duration-300"
                  >
                    <Icon className="text-base" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 px-8 pb-8">
              {localStorage.getItem("token") ? (
                <Link
                  to="/dashboard"
                  onClick={closeMenu}
                  className="block bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-2 rounded-xl shadow-lg shadow-cyan-500/30 transition text-center"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="px-4 py-2 text-sm rounded-lg text-slate-300 hover:text-cyan-400 transition text-center"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="px-5 py-2 text-sm rounded-xl border border-slate-600 hover:border-cyan-400 hover:text-cyan-400 transition text-center"
                  >
                    Register
                  </Link>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <Link
                      to="/register"
                      onClick={closeMenu}
                      className="block bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-2 rounded-xl shadow-lg shadow-cyan-500/30 transition text-center"
                    >
                      Get Started
                    </Link>
                  </motion.div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
