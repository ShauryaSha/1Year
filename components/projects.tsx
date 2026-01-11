"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const projects = [
    {
      name: "Chainge Community Initiative",
      role: "Live Project Associate",
      description:
        "Planned community-building and awareness initiatives. Built a 20-society database and coordinated stakeholder conversations, impacting 500+ individuals.",
      impact: "500+ individuals impacted",
    },
    {
      name: "Chord Fundraising Pitch Deck",
      role: "Deliverable Head",
      description:
        "Led a multi-member team to structure a standardized fundraising pitch deck synthesizing campaigns, success stories, and impact data.",
      impact: "Donor-ready asset created",
    },
    {
      name: "Tare Zameen Foundation Annual Report",
      role: "Deliverable Head",
      description:
        "Headed team to curate and sanitize projects, collaborations, audits, and financials into a standardized annual report.",
      impact: "Comprehensive reusable reference",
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

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-20 px-4 sm:px-8 bg-white">
      <motion.div
        ref={ref}
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-light mb-12 text-foreground">
          Academic Projects
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="p-6 border-2 border-pink-100 rounded-lg hover:border-pink-400 transition-all duration-300 hover:shadow-lg hover:shadow-pink-100/50"
              whileHover={{ y: -5 }}
            >
              <h3 className="text-lg font-medium text-foreground mb-2">{project.name}</h3>
              <p className="text-sm text-pink-500 font-medium mb-3">{project.role}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
              <div className="flex items-center gap-2">
                <motion.span
                  className="w-2 h-2 rounded-full bg-pink-400"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
                <span className="text-xs text-muted-foreground">{project.impact}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
