import { motion } from "framer-motion";
import profilePhoto from "../assets/profile.jpg";

const descriptionParagraphs = [
  "I’m a full-stack developer passionate about building clean, scalable, and user-focused applications. I work with JavaScript, React, Python, Flask, and SQL to deliver professional web solutions.",
  "I enjoy creating intuitive user experiences, optimizing performance, and exploring new technologies in the web development ecosystem. My goal is to build products that make a meaningful impact and help people solve real-world problems."
];

const letterStagger = 0.02; // stagger per letter

// Map key words to colors
const coloredWords = {
  "JavaScript": "#facc15",
  "React": "#06b6d4",
  "Python": "#10b981",
  "Flask": "#ec4899",
  "SQL": "#f97316"
};

export default function About() {
  const letterVariant = {
    hidden: { opacity: 0, x: -5 },
    visible: { opacity: 1, x: 0 },
  };

  // Split paragraph into words for color accent
  const renderColoredParagraph = (paragraph, pIdx) => {
    const words = paragraph.split(" ");
    const delay = pIdx === 0 ? 0 : descriptionParagraphs[0].length * letterStagger;

    return (
      <motion.p
        key={pIdx}
        className="text-lg text-gray-300 max-w-xl flex flex-wrap"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: letterStagger, delayChildren: delay },
          },
        }}
      >
        {words.map((word, wIdx) => {
          const chars = word.split("");
          return chars.map((char, cIdx) => {
            const key = `${pIdx}-${wIdx}-${cIdx}`;
            const color = coloredWords[word.replace(/[^a-zA-Z]/g, "")] || "inherit";
            return (
              <motion.span key={key} variants={letterVariant} style={{ color }}>
                {char}
              </motion.span>
            );
          }).concat(<span key={`${pIdx}-${wIdx}-space`}>&nbsp;</span>);
        })}
      </motion.p>
    );
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen px-8 gap-16 bg-gradient-to-br from-[#0a0a0a] to-[#111]">
      {/* Photo */}
      <motion.img
        src={profilePhoto}
        alt="CJ Kakai"
        className="w-96 h-96 md:w-[28rem] md:h-[28rem] rounded-3xl object-cover shadow-2xl"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      />

      {/* Text */}
      <div className="flex-1 space-y-6">
        <motion.h1
          className="text-6xl font-bold text-primary text-center md:text-left"
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          CJ Kakai
        </motion.h1>

        {descriptionParagraphs.map((p, idx) => renderColoredParagraph(p, idx))}
      </div>
    </div>
  );
}
