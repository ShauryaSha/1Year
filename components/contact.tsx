"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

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
    <section id="contact" className="py-20 px-4 sm:px-8 bg-white border-t-2 border-pink-100">
      <motion.div
        ref={ref}
        className="max-w-4xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <motion.h2 variants={itemVariants} className="text-4xl font-light mb-6 text-foreground">
          Let's Connect
        </motion.h2>

        <motion.p variants={itemVariants} className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm always open to interesting conversations and opportunities. Whether you have a project in mind or just
          want to chat about business and strategy, feel free to reach out!
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <motion.a
            href="mailto:ishika.231086@sggscc.ac.in"
            className="px-8 py-4 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition font-medium text-sm"
            whileHover={{ scale: 1.08, boxShadow: "0 15px 40px rgba(236, 72, 153, 0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Send Email
          </motion.a>
          <motion.a
            href="tel:+918368048700"
            className="px-8 py-4 rounded-full border-2 border-pink-500 text-pink-500 hover:bg-pink-50 transition font-medium text-sm"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            Call Me
          </motion.a>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
          <motion.div className="p-6 rounded-lg bg-pink-50 border-2 border-pink-100">
            <h3 className="font-medium text-foreground mb-2">Email</h3>
            <motion.a
              href="mailto:ishika.231086@sggscc.ac.in"
              className="text-pink-600 hover:text-pink-700 transition text-sm break-all"
              whileHover={{ x: 5 }}
            >
              ishika.231086@sggscc.ac.in
            </motion.a>
          </motion.div>
          <motion.div className="p-6 rounded-lg bg-pink-50 border-2 border-pink-100">
            <h3 className="font-medium text-foreground mb-2">Phone</h3>
            <motion.a
              href="tel:+918368048700"
              className="text-pink-600 hover:text-pink-700 transition text-sm"
              whileHover={{ x: 5 }}
            >
              +91 8368048700
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="pt-8 border-t-2 border-pink-100">
          <motion.p className="text-xs text-muted-foreground">
            © 2025 Ishika Mulani. Crafted with passion for excellence.
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  )
}
