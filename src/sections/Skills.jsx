import { motion } from "framer-motion";

const skills = [
  "HTML", "CSS", "JavaScript", "React",
  "Python", "Flask", "SQL", "SQLAlchemy",
  "Alembic", "Git"
];

// Accent colors for cards
const colors = ["#06b6d4", "#ec4899", "#facc15", "#10b981", "#f97316"];

const containerVariant = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.25 } }
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8 }
  }
};

export default function Skills() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-primary mb-10 text-center">
        Skills
      </h2>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        variants={containerVariant}
        initial="hidden"
        animate="visible"   
      >
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            className="p-6 rounded-xl text-center font-medium text-gray-200 cursor-default shadow-md transition-all"
            style={{ border: `2px solid ${colors[index % colors.length]}` }}
            variants={cardVariant}
            whileHover={{
              backgroundColor: colors[index % colors.length],
              color: "#000",
              scale: 1.05,
            }}
          >
            {skill}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
