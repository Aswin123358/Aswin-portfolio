import { useState } from "react";
import OmnitrixLoader from "./components/OmnitrixLoader";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaEnvelope,
  FaCode,
  FaDatabase,
  FaRobot,
} from "react-icons/fa";

import "./index.css";

const projects = [
  {
    title: "E-Commerce Website",
    description:
      "Full-stack e-commerce platform with authentication, product management, shopping cart and MongoDB integration.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/Aswin123358/E-Commerce-website",
  },
  {
    title: "IPL Match Winner Prediction",
    description:
      "Machine learning model that predicts IPL match winners using historical match data.",
    tech: ["Python", "Pandas", "Scikit-Learn", "Matplotlib"],
    github:
      "https://github.com/Aswin123358/IPL-Match-Winner-Prediction-Model",
  },
  {
    title: "IPL Prediction Models Comparison",
    description:
      "Comparison of multiple machine learning algorithms for IPL outcome prediction.",
    tech: ["Python", "Machine Learning", "Data Analysis"],
    github:
      "https://github.com/Aswin123358/IPL_Prediction_Models_Comparison",
  },
  {
    title: "Birthday Project",
    description:
      "Interactive birthday celebration website with animations and creative UI.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Aswin123358/birthday-project",
  },
];

export default function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <OmnitrixLoader
        onFinish={() => setLoading(false)}
      />
    );
  }
  return (
    
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      {/* Background Glow */}
      <div className="hex-bg"></div>
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/20 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-lime-400/20 blur-3xl rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/70 border-b border-green-500">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-green-400">
            OMNITRIX PORTFOLIO
          </h1>

          <div className="hidden md:flex gap-8">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

    

      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <img
            src="./public/omnitrix.png"
            alt="Omnitrix"
            className="w-56 h-56 mx-auto hero-float omnitrix-rotate"
          />

          <h1 className="text-6xl font-bold mt-8 text-green-400">
            ASWIN RAJ
          </h1>

          <p className="mt-4 text-xl text-gray-300">
            M.Sc Computer Science Student
          </p>

          <p className="mt-4 max-w-2xl mx-auto text-gray-400">
            Building AI solutions, Machine Learning models, and modern web
            applications inspired by innovation and futuristic technology.
          </p>

          <div className="flex gap-4 justify-center mt-8 flex-wrap">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full bg-green-500 text-black font-bold hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="https://github.com/Aswin123358"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full border border-green-500 hover:bg-green-500 hover:text-black transition"
            >
              GitHub
            </a>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-green-400 mb-10">About Me</h2>

        <div className="bg-zinc-900 p-8 rounded-3xl border border-green-500">
          <p className="text-lg leading-8 text-gray-300">
            I am Aswin Raj, an M.Sc Computer Science student passionate about
            Artificial Intelligence, Machine Learning, Deep Learning and Full
            Stack Web Development. I enjoy creating practical solutions using
            technology and continuously improving my skills through projects and
            research.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-green-400 mb-10">Skills</h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-zinc-900 p-8 rounded-3xl border border-green-500">
            <FaCode size={40} className="text-green-400 mb-4" />
            <h3 className="text-2xl mb-4">Development</h3>
            <p>HTML, CSS, JavaScript, React, Node.js, Express.js</p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-green-500">
            <FaRobot size={40} className="text-green-400 mb-4" />
            <h3 className="text-2xl mb-4">AI & ML</h3>
            <p>
              Python, Machine Learning, Deep Learning, Data Analytics,
              Scikit-Learn
            </p>
          </div>

          <div className="bg-zinc-900 p-8 rounded-3xl border border-green-500">
            <FaDatabase size={40} className="text-green-400 mb-4" />
            <h3 className="text-2xl mb-4">Database</h3>
            <p>MongoDB, SQL, Data Management</p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-green-400 mb-10">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              whileHover={{ scale: 1.03 }}
              key={index}
              className="bg-zinc-900 border border-green-500 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold text-green-400 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-5">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2 bg-green-500 text-black rounded-full font-bold"
              >
                <FaGithub />
                View Repository
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-green-400 mb-10">
          Education
        </h2>

        <div className="border-l-4 border-green-500 pl-8 space-y-10">
          <div>
            <h3 className="text-2xl font-bold">
              M.Sc Computer Science
            </h3>
            <p className="text-gray-400">Current Degree</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold">
              Bachelor's Degree
            </h3>
            <p className="text-gray-400">
              Add your college details here
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold">
              Higher Secondary Education
            </h3>
            <p className="text-gray-400">
              Add your school details here
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-green-400 mb-10">Contact</h2>

        <div className="bg-zinc-900 border border-green-500 rounded-3xl p-10">
          <p className="mb-4 text-lg">
            Interested in collaborating or discussing projects?
          </p>

          <a
            href="mailto:yourmail@example.com"
            className="inline-flex items-center gap-3 px-6 py-3 bg-green-500 text-black rounded-full font-bold"
          >
            <FaEnvelope />
            Contact Me
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-green-500 py-8 text-center text-gray-400">
        © 2026 Aswin Raj | Ben 10 Alien Force Portfolio
      </footer>
    </div>
  );
}