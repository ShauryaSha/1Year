"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <section id="about" className="w-full min-h-screen bg-white overflow-hidden" ref={ref}>
      <div className="flex h-screen">
        {/* LEFT SIDE: Image + Vertical Text Stripe */}
        <div className="flex w-1/2">
          {/* Main portrait image - upside-down rotation */}
          <motion.div
            className="flex-1 overflow-hidden"
            variants={fadeInVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            <img
              src="/professional-black-white-portrait-woman.png"
              alt="Ishika Mulani portrait"
              className="w-full h-full object-cover rotate-180"
            />
          </motion.div>

          {/* Vertical Text Stripe */}
          <div className="w-[12%] bg-[#FFB6D9] flex items-center justify-center">
            <div className="flex flex-col gap-8 h-full py-8">
              <div className="writing-mode-vertical rotate-180 text-center text-xs tracking-widest font-light uppercase text-black transform">
                <span>Meet Ishika</span>
              </div>
              <div className="writing-mode-vertical rotate-180 text-center text-xs tracking-widest font-light uppercase text-black transform">
                <span>Meet Ishika</span>
              </div>
              <div className="writing-mode-vertical rotate-180 text-center text-xs tracking-widest font-light uppercase text-black transform">
                <span>Meet Ishika</span>
              </div>
              <div className="writing-mode-vertical rotate-180 text-center text-xs tracking-widest font-light uppercase text-black transform">
                <span>Meet Ishika</span>
              </div>
              <div className="writing-mode-vertical rotate-180 text-center text-xs tracking-widest font-light uppercase text-black transform">
                <span>Meet Ishika</span>
              </div>
              <div className="writing-mode-vertical rotate-180 text-center text-xs tracking-widest font-light uppercase text-black transform">
                <span>Meet Ishika</span>
              </div>
              <div className="writing-mode-vertical rotate-180 text-center text-xs tracking-widest font-light uppercase text-black transform">
                <span>Meet Ishika</span>
              </div>
              <div className="writing-mode-vertical rotate-180 text-center text-xs tracking-widest font-light uppercase text-black transform">
                <span>Meet Ishika</span>
              </div>
              <div className="writing-mode-vertical rotate-180 text-center text-xs tracking-widest font-light uppercase text-black transform">
                <span>Meet Ishika</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Content on white background */}
        <motion.div
          className="flex-1 bg-white p-16 flex flex-col justify-between"
          variants={fadeInVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Top: Headline and Body Text */}
          <div>
            {/* Condensed Bold Headline */}
            <motion.h1
              className="font-black uppercase leading-tight mb-12 text-black text-4xl lg:text-5xl"
              style={{ fontFamily: '"Geist", sans-serif', letterSpacing: "-0.02em" }}
              variants={fadeInVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.1 }}
            >
              Commerce <br />
              Strategist <br />& Impact <br />
              Builder
            </motion.h1>

            {/* Body Text */}
            <motion.div
              className="max-w-md space-y-6"
              variants={fadeInVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              transition={{ delay: 0.2 }}
            >
              <p className="text-xs uppercase tracking-wide leading-relaxed text-black font-light">
                B.Com (Hons) student at Sri Guru Gobind Singh College of Commerce, University of Delhi. Specialized in
                business strategy, market research, and strategic consulting with a stellar academic record (8.48 CGPA).
              </p>
              <p className="text-xs uppercase tracking-wide leading-relaxed text-black font-light">
                Experience spans FICCI, Frost & Sullivan, and strategic consulting. Founder of Feeding Squad—a
                student-led non-profit for animal welfare. Passionate about leveraging business acumen for positive
                social impact.
              </p>
            </motion.div>
          </div>

          {/* Bottom-Right: Offset Square Portrait */}
          <motion.div
            className="relative w-32 h-40 ml-auto"
            variants={fadeInVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            transition={{ delay: 0.3 }}
          >
            
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
