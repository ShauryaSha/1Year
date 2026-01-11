"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function Achievements() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  const achievements = [
    "Letter of Recognition from manager at Frost & Sullivan for exceptional performance",
    "Best Performer for CSR Initiative among 70+ consultants at 180 Degrees Consulting",
    "Data Visualization Project using Power BI and Excel",
    "McKinsey Forward Program Completion Badge",
    "Commerce ki Aan Award - Top Performing Commerce Student (Class XII)",
    "First Runner-Up in Case Competitions (SSCBS, 180 DC Manipal, Urja Commerce)",
    "Second Runner-Up in Multiple Case Competitions",
    "Finals in Business Plan Competitions (SRCC, IIMs, Master's Union) among 500+ applicants",
  ]

  const socialInitiatives = [
    {
      title: "Feeding Squad Founder",
      description:
        "Founded a student-led non-profit for animal welfare, leading 20+ volunteers and executing 10+ successful drives.",
      impact: "20+ volunteers",
    },
    {
      title: "Health Awareness Champion",
      description:
        "Conducted menstrual health awareness sessions for 50+ girls in collaboration with partner organizations.",
      impact: "50+ girls reached",
    },
    {
      title: "Education Mentor",
      description:
        "Collaborated with 50 volunteers to provide education and mentorship to underprivileged children across 5 kindergartens with Shubhkarman Foundation.",
      impact: "5 kindergartens",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="achievements" className="py-20 px-4 sm:px-8 bg-white">
      <motion.div
        ref={ref}
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-light mb-12 text-foreground">
          Recognition & Awards
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="flex gap-4 p-4 rounded-lg hover:bg-pink-50/50 transition-colors group"
              whileHover={{ x: 5 }}
            >
              <motion.div
                className="w-2 h-2 rounded-full bg-pink-400 mt-2 flex-shrink-0"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: idx * 0.1 }}
              />
              <p className="text-muted-foreground leading-relaxed text-sm group-hover:text-foreground transition-colors">
                {achievement}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.h3 variants={itemVariants} className="text-2xl font-light text-foreground mb-6">
          Social Impact Initiatives
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {socialInitiatives.map((initiative, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="p-6 bg-gradient-to-br from-pink-50/50 to-white border-2 border-pink-100 rounded-lg hover:border-pink-400 transition-all duration-300"
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(236, 72, 153, 0.15)" }}
            >
              <div className="flex items-start gap-3 mb-3">
                <motion.div
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-400 to-pink-500 flex items-center justify-center text-white font-bold text-sm"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
                >
                  {idx + 1}
                </motion.div>
                <h4 className="font-medium text-foreground">{initiative.title}</h4>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{initiative.description}</p>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-pink-600 bg-pink-100 px-3 py-1 rounded-full">
                  {initiative.impact}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
