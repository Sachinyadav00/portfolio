import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "E-Commerce Website",
    description:
      "A modern e-commerce platform with responsive UI, product filtering, and secure checkout.",
    tech: ["React", "TailwindCSS", "Node.js", "MongoDB"],
    img: "https://repository-images.githubusercontent.com/456963513/82528385-a73f-488f-9003-513321283a6b",
    live: "#",
    github: "#",
  },
  {
    title: "Job Seeking Platform",
    description:
      "A MERN-based job portal with role-based authentication, real-time chat, and resume uploads.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjB4AHBJK25GNUx3cs66FuoiBUDiwCTW1urN-MINtV7zI67eunJ6jHa_2EMTEO1vDjT9pIHnLYZ4Z9Ygzf4v4OygRlm4Yl5FcbrZzCtU07rV7J2ZxEwsYkuiHnSmoOxD3AUlb93k-5xRVo6JIRBpafVHF4l9kmcL9ctNgFpsa3uJBTYTP22ZabyFjswclI/s16000/jobsathi-1.png",
    live: "https://job-saathi.vercel.app/",
    github: "https://github.com/Sachinyadav00/JOBSaathi",
  },
  {
    title: "Tourism Website",
    description:
      "A visually rich tourism guide platform with location search, maps, and booking system.",
    tech: ["React", "TailwindCSS", "Google Maps API"],
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh7MBL4HZzpZtIiw3d5_5YMv0vwl34kvjjSzzGePTOgjAciJOWCw1hDIaRz_myRjk7D6UIBSp4ux3iBO12z66qiVmtLlrmPnEfm29swozpyVWo-JqAnvzRJp_Rmxch-_aI0VLWFWyUpIzqp4qJXaxBccgwlHAwLFCUDGfUd9cQXOt7CF-8MBDaVFNhQTEQ/s16000/travel-world.png",
    live: "https://tourism-world-ten.vercel.app/home",
    github: "https://github.com/Sachinyadav00/tourismworld",
  },
  {
    title: "SkillSwap Platform",
    description:
      "A skill exchange platform with real-time chat, green-dot presence, and encrypted messaging.",
    tech: ["React", "TailwindCSS", "Socket.IO", "Node.js", "MongoDB"],
    img: "https://static.skillshare.com/uploads/discussion/tmp/f26e57c7",
    live: "#",
    github: "https://github.com/Sachinyadav00/skillswap",
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Projects = () => {
  return (
    <section
      className="relative pt-[100px] pb-20 overflow-hidden" // Padding to avoid navbar overlap
      id="projects"
    >
      {/* Gradient Background Blobs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-cyan-300 rounded-full mix-blend-multiply filter blur-[120px] opacity-40 animate-pulse"></div>
      <div className="absolute top-40 -right-40 w-[500px] h-[500px] bg-blue-300 rounded-full mix-blend-multiply filter blur-[120px] opacity-40 animate-pulse"></div>
      <div className="absolute top-[70%] left-[20%] w-[400px] h-[400px] bg-purple-300 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-pulse"></div>

      {/* Heading */}
      <div className="relative z-10 flex flex-col items-center text-center mb-16">
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My Works
        </motion.h2>
        <div className="mt-4 w-24 h-[3px] bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 rounded-full"></div>
        <motion.p
          className="mt-4 text-gray-600 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          A collection of my featured projects — blending creativity with
          functionality.
        </motion.p>
      </div>

      {/* Projects */}
      <div className="relative z-10 container mx-auto px-4 space-y-24">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            className={`flex flex-col md:flex-row items-center gap-10 ${
              i % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            variants={fadeInUp}
          >
            {/* Project Image Card */}
            <motion.div
              className="relative group md:w-1/2 w-full overflow-hidden rounded-2xl shadow-xl border border-white/20 backdrop-blur-xl bg-white/10"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex justify-center items-center gap-6 transition-all">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black p-3 rounded-full hover:bg-gradient-to-r hover:from-cyan-500 hover:to-blue-500 hover:text-white transition"
                >
                  <FaExternalLinkAlt size={20} />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-black p-3 rounded-full hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-900 hover:text-white transition"
                >
                  <FaGithub size={20} />
                </a>
              </div>
            </motion.div>

            {/* Project Info */}
            <div className="md:w-1/2">
              <h3 className="text-3xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-cyan-400/20 to-blue-400/20 text-cyan-700 border border-cyan-300/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
