"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export function Hero() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <section
      id="hero"
      className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-pink-150 relative overflow-hidden flex items-center justify-center pt-24"
    >
      <motion.div
        className="absolute top-10 right-10 w-48 h-48 bg-white/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-40 h-40 bg-white/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
      />

      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full px-6 sm:px-12 lg:px-16 max-w-7xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left content block */}
            <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="space-y-8">
              <motion.div variants={fadeInUp} className="text-xs font-light tracking-[0.2em] uppercase text-black">
                Commerce Strategic Consultant
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-6xl sm:text-7xl lg:text-8xl font-black uppercase leading-[0.9] tracking-tight text-black"
              >
                ISHIKA <br /> MULANI <br /> 
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xs sm:text-sm font-light tracking-widest uppercase text-black/70 max-w-md leading-relaxed"
              >
                Specializing in market research, data-driven consulting, and strategic business analysis. Passionate
                about transforming insights into actionable growth strategies.
              </motion.p>

              <motion.div variants={fadeInUp} className="pt-6">
                <motion.a
                  href="#experience"
                  className="inline-block px-8 py-3 border-2 border-black rounded-full text-xs font-light tracking-wider uppercase text-black hover:bg-black hover:text-pink-100 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Explore Work
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              className="flex justify-center lg:justify-end"
            >
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-full lg:max-w-md">
                {/* Circular image container with subtle shadow */}
                <motion.div
                  className="w-full h-full rounded-full overflow-hidden shadow-2xl"
                  animate={{
                    y: [0, 10, 0],
                  }}
                  transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                >
                  <img src="/images/image.png" alt="Ishika Mulani - Portfolio" className="w-full h-full object-cover" />
                </motion.div>

                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-black/20"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, linear: true }}
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="absolute bottom-8 left-6 sm:left-12 text-xs font-light tracking-widest uppercase text-black/50"
          >
            Scroll to explore
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
