"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import ScrollFloat from "@/components/ScrollFloat"
import { Separator } from "@/components/ui/separator"

export function LookAtTheTimeSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const clockX = useTransform(scrollYProgress, [0, 1], ["30%", "-10%"])
  const textRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-4, 0, 4])

  return (
    <section
      ref={ref}
      id="look-at-the-time"
      className="relative min-h-screen bg-black overflow-hidden py-16"
    >
      {/* Meditation gif as background */}
      <div className="absolute inset-0 z-0 opacity-10 flex items-center justify-center">
        <img
          src="/videos/chuddha-medidation.gif"
          alt=""
          className="w-full h-full object-cover bw-filter"
        />
      </div>

      {/* Giant tilted heading */}
      <motion.div
        style={{ rotate: textRotate }}
        className="relative z-10 px-4 md:px-10 mb-8"
      >
        <div className="overflow-hidden">
          <h2
            className="font-display text-white leading-none"
            style={{ fontSize: "clamp(2.5rem, 9vw, 9rem)", fontFamily: "var(--font-black-han-sans)" }}
          >
            WOULD YOU
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2
            className="font-display text-white leading-none"
            style={{ fontSize: "clamp(2.5rem, 9vw, 9rem)", fontFamily: "var(--font-black-han-sans)" }}
          >
            PLEASE LOOK
          </h2>
        </div>
        <div className="overflow-hidden flex items-baseline gap-4 flex-wrap">
          <h2
            className="font-display text-white leading-none"
            style={{ fontSize: "clamp(2.5rem, 9vw, 9rem)", fontFamily: "var(--font-black-han-sans)" }}
          >
            AT THE
          </h2>
          {/* TIME in inverted box */}
          <div className="bg-white px-4 py-1 inline-block">
            <h2
              className="font-display text-black leading-none"
              style={{ fontSize: "clamp(2.5rem, 9vw, 9rem)", fontFamily: "var(--font-black-han-sans)" }}
            >
              TIME
            </h2>
          </div>
        </div>
      </motion.div>

      <Separator className="bg-white/20 mx-4 md:mx-10 mb-12" />

      {/* Clock gif + content */}
      <div className="relative z-10 flex flex-col lg:flex-row gap-8 px-4 md:px-10 items-center">

        {/* Clock gif — big */}
        <motion.div
          style={{ x: clockX, width: "clamp(220px, 35vw, 480px)" }}
          className="flex-shrink-0"
        >
          <img
            src="/videos/look-at-the-time-nothing-clock.gif"
            alt="Look at the time — nothing clock"
            className="w-full bw-filter"
          />
          <div className="bg-white text-black text-center font-mono text-xs tracking-widest py-2">
            IT IS: NOTHING O'CLOCK
          </div>
        </motion.div>

        {/* Right side — stacked chaos */}
        <div className="flex-1">

          {/* ScrollFloat text */}
          <ScrollFloat
            containerClassName="mb-6"
            textClassName="text-white font-display tracking-tighter"
            animationDuration={1.2}
          >
            Time is a flat circle and nothing is on it
          </ScrollFloat>

          {/* Drink gif */}
          <div className="flex gap-4 items-start flex-wrap">
            <div style={{ width: "clamp(120px, 18vw, 240px)" }}>
              <img
                src="/videos/chud-enjoy-drink.gif"
                alt="Chud enjoy drink"
                className="w-full bw-filter"
              />
            </div>

            {/* Love frame gif — rotated */}
            <motion.div
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ width: "clamp(100px, 16vw, 200px)" }}
            >
              <img
                src="/videos/chud-love-frame.gif"
                alt="Chud love frame"
                className="w-full bw-filter"
              />
            </motion.div>
          </div>

          {/* Mono text block */}
          <div className="mt-8 border-l-2 border-white pl-6">
            <p className="font-mono text-white/60 text-xs tracking-[0.2em] leading-loose">
              THE CHUD CHECKED THE TIME.<br />
              IT WAS THE SAME AS BEFORE.<br />
              HE PUT DOWN HIS PHONE.<br />
              NOTHING HAD HAPPENED.<br />
              HE WAS CORRECT.
            </p>
          </div>

          {/* Billions must love image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mt-8 -rotate-2 inline-block"
            style={{ width: "clamp(150px, 25vw, 320px)" }}
          >
            <img
              src="/images/billions-must-love.jpg"
              alt="Billions must love"
              className="w-full bw-filter"
            />
          </motion.div>
        </div>
      </div>

      {/* Matrix agent — bottom corner */}
      <div
        className="absolute bottom-0 right-0 z-[5] opacity-50 pointer-events-none"
        style={{ width: "clamp(120px, 20vw, 260px)" }}
      >
        <img
          src="/videos/matrix-agent-chud.gif"
          alt="Matrix agent chud"
          className="w-full bw-filter"
        />
      </div>
    </section>
  )
}
