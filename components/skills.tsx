"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const skills = [
    {
      category: "Data & Analytics",
      items: [
        "Advanced MS Excel (AI Automation)",
        "Power BI",
        "Tableau",
        "Alteryx (Basic)",
        "Statistics and Data Analysis",
      ],
      icon: "📊",
    },
    {
      category: "Business Tools",
      items: ["PowerPoint", "Canva", "Tally", "Financial Analysis"],
      icon: "💼",
    },
    {
      category: "Core Competencies",
      items: ["Strategic Research", "Competitive Analysis", "Market Research", "Consulting", "Data Visualization"],
      icon: "🎯",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const categoryVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <section id="skills" className="py-20 px-4 sm:px-8 bg-pink-50/30">
      <motion.div
        ref={ref}
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 variants={categoryVariants} className="text-4xl font-light mb-12 text-foreground">
          Skills
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skillGroup, idx) => (
            <motion.div key={idx} variants={categoryVariants}>
              <motion.div
                className="flex items-center gap-3 mb-6 p-4 rounded-lg bg-white border-2 border-pink-100 hover:border-pink-400 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-2xl">{skillGroup.icon}</span>
                <h3 className="text-lg font-medium text-foreground">{skillGroup.category}</h3>
              </motion.div>

              <motion.ul className="space-y-3" variants={containerVariants} initial="hidden" animate="visible">
                {skillGroup.items.map((skill, sidx) => (
                  <motion.li
                    key={sidx}
                    variants={itemVariants}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-pink-50/50 transition-colors group"
                    whileHover={{ x: 5 }}
                  >
                    <motion.span
                      className="w-2 h-2 rounded-full bg-pink-400 mt-2 flex-shrink-0 group-hover:scale-150"
                      transition={{ duration: 0.3 }}
                    />
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors text-sm">
                      {skill}
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
