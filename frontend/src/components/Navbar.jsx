import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiHome,
  FiGrid,
  FiLayers,
  FiArrowRight,
  FiMenu,
  FiX,
} from "react-icons/fi";

const NAV_ITEMS = [
  { label: "Home", icon: FiHome, href: "#home" },
  { label: "Features", icon: FiGrid, href: "#features" },
  { label: "How It Works", icon: FiLayers, href: "#how-it-works" },
  { label: "Get Started", icon: FiArrowRight, href: "#contact" },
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

  // Lock body scroll and handle Escape key while mobile drawer is open
  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 py-3.5">

        {/* Logo */}

        <Link
          to="/"
          className="flex items-center gap-2.5 flex-shrink-0 whitespace-nowrap"
        >
          <img
            src="/images/devmentor-icon.png.png"
            alt="DevMentor AI logo"
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain flex-shrink-0"
          />

          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white whitespace-nowrap">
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
          aria-controls="mobile-nav-drawer"
          className="lg:hidden flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-cyan-400 transition flex-shrink-0"
        >
          {menuOpen ? (
            <FiX className="text-2xl" />
          ) : (
            <FiMenu className="text-2xl" />
          )}
        </button>

      </div>
    </motion.nav>

    {/* Full-viewport mobile navigation drawer */}

    <AnimatePresence>
      {menuOpen && (
        <motion.div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="fixed inset-0 z-[60] lg:hidden w-full h-dvh bg-slate-950 flex flex-col overflow-y-auto"
        >
          <div className="flex items-center justify-between px-6 py-3.5 border-b border-slate-800 shrink-0">
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center gap-2.5 flex-shrink-0 whitespace-nowrap"
            >
              <img
                src="/images/devmentor-icon.png.png"
                alt="DevMentor AI logo"
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain flex-shrink-0"
              />

              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white whitespace-nowrap">
                Dev<span className="text-cyan-400">Mentor</span> AI
              </span>
            </Link>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              autoFocus
              className="flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-cyan-400 transition flex-shrink-0"
            >
              <FiX className="text-2xl" />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-between px-6 py-6 overflow-y-auto">
            <ul className="flex flex-col gap-1 text-base font-medium text-slate-300">
              {NAV_ITEMS.map(({ label, icon: Icon, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={closeMenu}
                    className="flex items-center gap-3 py-3.5 px-3 rounded-xl hover:bg-slate-900 hover:text-cyan-400 transition duration-200"
                  >
                    <Icon className="text-lg text-cyan-400" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 pt-6 mt-6 border-t border-slate-800">
              {localStorage.getItem("token") ? (
                <Link
                  to="/dashboard"
                  onClick={closeMenu}
                  className="block bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl shadow-lg shadow-cyan-500/30 transition text-center"
                >
                  Go to Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="px-4 py-2.5 text-sm rounded-xl border border-slate-800 text-slate-300 hover:border-slate-700 hover:text-cyan-400 transition text-center"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="px-5 py-2.5 text-sm rounded-xl border border-slate-600 text-slate-200 hover:border-cyan-400 hover:text-cyan-400 transition text-center"
                  >
                    Register
                  </Link>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link
                      to="/register"
                      onClick={closeMenu}
                      className="block bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-6 py-3 rounded-xl shadow-lg shadow-cyan-500/30 transition text-center"
                    >
                      Get Started
                    </Link>
                  </motion.div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}

export default Navbar;
