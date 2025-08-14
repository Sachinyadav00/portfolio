import { motion } from "framer-motion";

const skills = [
  "html",
  "css",
  "js",
  "python",
  "cpp",
  "react",
  "redux",
  "tailwind",
  "bootstrap",
  "vite",
  "nodejs",
  "express",
  "graphql",
  "prisma",
  "mongodb",
  "postgres",
  "mysql",
  "aws",
  "vercel",
  "netlify",
  "docker",
  "git",
  "github",
  "vscode",
  "postman",
];

export default function SkillsSection() {
  return (
    <section
      className="min-h-screen flex flex-col justify-center items-center px-4 mt-0 mb-0"
      id="stack"
    >
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
        🚀 My Creative Toolbox
      </h2>
      <p className="text-gray-400 mt-3 max-w-xl text-center leading-relaxed">
        A curated set of tools, frameworks, and platforms I use to design,
        build, and ship exceptional products.
      </p>

      {/* Skills Grid */}
      <motion.div
        className="mt-10 flex flex-wrap justify-center gap-6 max-w-5xl"
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.07,
            },
          },
        }}
      >
        {skills.map((icon, index) => (
          <motion.img
            key={index}
            src={`https://skillicons.dev/icons?i=${icon}`}
            alt={icon}
            className="w-10 h-10 sm:w-12 sm:h-12"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        ))}
      </motion.div>
    </section>
  );
}
