import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaHeart,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-black text-cyan-400">

              DevMentor AI

            </h2>

            <p className="text-slate-400 mt-5 leading-8">

              AI Powered Career Coach for Engineering Students.

              Analyze resumes, practice interviews,

              discover learning roadmaps and become

              placement ready.

            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-white font-bold text-xl mb-5">

              Quick Links

            </h3>

            <ul className="space-y-3 text-slate-400">

              <li><a href="#" className="hover:text-cyan-400">Home</a></li>

              <li><a href="#features" className="hover:text-cyan-400">Features</a></li>

              <li><a href="#" className="hover:text-cyan-400">Dashboard</a></li>

              <li><a href="#" className="hover:text-cyan-400">About</a></li>

            </ul>

          </div>

          {/* Features */}

          <div>

            <h3 className="text-white font-bold text-xl mb-5">

              AI Features

            </h3>

            <ul className="space-y-3 text-slate-400">

              <li>Resume Analyzer</li>

              <li>Mock Interview</li>

              <li>Job Match</li>

              <li>Career Roadmap</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-white font-bold text-xl mb-5">

              Connect

            </h3>

            <div className="flex gap-4 text-2xl">

              <a href="#" className="text-slate-400 hover:text-cyan-400">

                <FaGithub />

              </a>

              <a href="#" className="text-slate-400 hover:text-cyan-400">

                <FaLinkedin />

              </a>

              <a href="#" className="text-slate-400 hover:text-pink-400">

                <FaInstagram />

              </a>

              <a href="#" className="text-slate-400 hover:text-green-400">

                <FaEnvelope />

              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-slate-500">

            © 2026 DevMentor AI. All Rights Reserved.

          </p>

          <p className="text-slate-500 flex items-center gap-2 mt-4 md:mt-0">

            Made with

            <FaHeart className="text-red-500" />

            by Team DevMentor AI

          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;