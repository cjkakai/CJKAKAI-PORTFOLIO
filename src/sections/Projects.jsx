import { motion } from "framer-motion";

const projects = [
  {
    title: "JavaScript Project",
    description: "An interactive web app built with vanilla JS.",
    tech: ["JavaScript", "HTML", "CSS"],
    link: "#",
  },
  {
    title: "React Project",
    description: "A CRUD app using React and JSON Server.",
    tech: ["React", "JSON Server", "Tailwind"],
    link: "#",
  },
  {
    title: "Python CLI Project",
    description: "A command-line clinic appointment system.",
    tech: ["Python", "SQLAlchemy", "Alembic"],
    link: "#",
  },
];

const containerVariant = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.25 } }
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const techColors = {
  JavaScript: "#facc15",
  React: "#06b6d4",
  Python: "#10b981",
  HTML: "#e34c26",
  CSS: "#264de4",
  "JSON Server": "#ec4899",
  Tailwind: "#38bdf8",
  SQLAlchemy: "#f97316",
  Alembic: "#a78bfa",
  SQL: "#f97316"
};

export default function Projects() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-16">
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-10 text-center">
        Projects
      </h2>

      <motion.div
        className="grid gap-8 md:grid-cols-2 w-full max-w-6xl"
        variants={containerVariant}
        initial="hidden"
        animate="visible" // changed from whileInView
      >
        {projects.map((project) => (
          <motion.div
            key={project.title}
            className="bg-[#1a1a1a] p-6 rounded-xl shadow-md cursor-pointer transition-all hover:shadow-primary/40 hover:scale-105"
            variants={cardVariant}
          >
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="text-gray-400 mt-2">{project.description}</p>
            
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="text-sm font-medium px-2 py-1 rounded"
                  style={{ backgroundColor: techColors[tech], color: "#000" }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 text-primary hover:underline"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
