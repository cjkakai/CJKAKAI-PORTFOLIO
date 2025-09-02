import { motion } from "framer-motion";
import { Mail, GithubIcon, LinkedinIcon, BookOpen } from "lucide-react";

const contacts = [
  { label: "Email", icon: <Mail size={18} />, link: "mailto:cjkakai5@gmail.com", color: "#06b6d4" },
  { label: "GitHub", icon: <GithubIcon size={18} />, link: "https://github.com/cjkakai", color: "#f97316" },
  { label: "LinkedIn", icon: <LinkedinIcon size={18} />, link: "https://www.linkedin.com/in/cj-kakai-b66a76200", color: "#0ea5e9" },
  { label: "Medium", icon: <BookOpen size={18} />, link: "https://cjkakai.medium.com", color: "#ec4899" },
  { label: "Tel", icon: <Mail size={18} />, value: "+254 704 91950", color: "#10b981" }
];

const containerVariant = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } }
};

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-16 bg-[#0a0a0a]">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-primary mb-10 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Contact
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full"
        variants={containerVariant}
        initial="hidden"
        animate="visible" // removed whileInView
      >
        {contacts.map((contact) =>
          contact.link ? (
            <motion.a
              key={contact.label}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl shadow-md font-medium transition-all hover:scale-105"
              style={{ backgroundColor: contact.color, color: "#000" }}
              variants={itemVariant}
            >
              {contact.icon}
              {contact.label}
            </motion.a>
          ) : (
            <motion.div
              key={contact.label}
              className="flex items-center gap-3 p-4 rounded-xl shadow-md font-medium"
              style={{ backgroundColor: contact.color, color: "#000" }}
              variants={itemVariant}
            >
              {contact.icon}
              {contact.value}
            </motion.div>
          )
        )}
      </motion.div>
    </div>
  );
}
