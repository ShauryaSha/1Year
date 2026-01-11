"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const experiences = [
    {
      title: "Summer Intern, FICCI",
      period: "Jun 2025 - Jul 2025",
      description:
        "Conducted competitive landscape analysis and secondary research for G20 EMPOWER initiatives. Created 5+ structured PowerPoint knowledge materials and curated 15+ blogs, boosting engagement by 40%.",
      highlight: "40% increase in engagement",
    },
    {
      title: "Growth Opportunity Analyst, Frost & Sullivan",
      period: "Jan 2025 - Apr 2025",
      description:
        "Led in-depth research on 60+ ICT and cybersecurity companies. Documented business models and delivered 15+ strategic insights per presentation using structured frameworks.",
      highlight: "60+ companies analyzed",
    },
    {
      title: "Consultant, 180 Degrees Consulting",
      period: "Sep 2023 - Aug 2024",
      description:
        "Engaged in client outreach, strategy, and consulting while managing 10+ clients. Delivered pitch decks, annual reports, and website optimizations. Secured 2 client conversions.",
      highlight: "2000+ impressions driven",
    },
    {
      title: "Marketing Head, Finance and Investment Cell",
      period: "Jul 2024 - Jul 2025",
      description:
        "Led marketing strategy and society operations, mentoring team members and managing collaborations. Drove 1,000+ registrations and executed flagship Financial Mentorship Program (400+ registrations).",
      highlight: "1000+ registrations",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="experience" className="py-20 px-4 sm:px-8 bg-pink-50/30">
      <motion.div
        ref={ref}
        className="max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-light mb-12 text-foreground">
          Experience
        </motion.h2>
        <div className="space-y-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="border-l-4 border-pink-400 pl-8 py-4 hover:pl-10 transition-all duration-300"
              whileHover={{ x: 5 }}
            >
              <h3 className="text-xl font-medium text-foreground mb-1">{exp.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{exp.period}</p>
              <p className="text-muted-foreground leading-relaxed mb-3">{exp.description}</p>
              <motion.span
                className="inline-block px-4 py-1.5 bg-pink-100 text-pink-600 text-xs font-medium rounded-full"
                whileHover={{ scale: 1.05 }}
              >
                {exp.highlight}
              </motion.span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
