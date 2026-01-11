"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const education = [
    {
      degree: "B.Com (Honours)",
      school: "Sri Guru Gobind Singh College of Commerce, University of Delhi",
      year: "2023 - 2026",
      cgpa: "8.48 CGPA",
      color: "from-pink-400 to-pink-500",
    },
    {
      degree: "AISSCE (Class XII)",
      school: "Seedling Public School, Jaipur",
      year: "2023",
      cgpa: "94.8%",
      color: "from-pink-300 to-pink-400",
    },
    {
      degree: "AISSE (Class X)",
      school: "Seedling Public School, Jaipur",
      year: "2021",
      cgpa: "94.6%",
      color: "from-pink-200 to-pink-300",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="education" className="py-20 px-4 sm:px-8 bg-pink-50/20">
      <motion.div
        ref={ref}
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-light mb-12 text-foreground">
          Education
        </motion.h2>
        <div className="space-y-6">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative overflow-hidden rounded-lg p-6 border-2 border-pink-100 hover:border-pink-300 transition-all duration-300"
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${edu.color}`} />
              <div className="absolute top-0 right-0 w-0 h-full bg-pink-50/30 group-hover:w-full transition-all duration-300" />

              <div className="relative">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-medium text-foreground">{edu.degree}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{edu.school}</p>
                  </div>
                  <motion.span
                    className="text-sm font-semibold text-pink-500 bg-pink-100 px-3 py-1 rounded-full"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
                  >
                    {edu.cgpa}
                  </motion.span>
                </div>
                <p className="text-sm text-muted-foreground">{edu.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
