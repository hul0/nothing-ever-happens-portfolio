"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export function ItsOverSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const x1 = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"])
  const x2 = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"])
  const rotate1 = useTransform(scrollYProgress, [0, 1], [-8, 8])
  const rotate2 = useTransform(scrollYProgress, [0, 1], [5, -5])

  return (
    <section
      ref={ref}
      id="its-over"
      className="relative min-h-screen bg-black overflow-hidden py-24"
    >
      {/* Massive background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
        aria-hidden="true"
      >
        <span
          className="font-display text-white/[0.04] whitespace-nowrap"
          style={{ fontSize: "clamp(8rem, 30vw, 28rem)", fontFamily: "var(--font-black-han-sans)" }}
        >
          OVER
        </span>
      </div>

      {/* Main heading — drifts left */}
      <motion.div style={{ x: x1 }} className="relative z-10 px-4 md:px-12 mb-16">
        <h2 className="font-display text-giant text-white leading-none">
          ITS
        </h2>
        <h2 className="font-display text-giant text-white leading-none -mt-4 md:-mt-8">
          OVER
        </h2>
      </motion.div>

      {/* Gifs chaos grid */}
      <div className="relative z-10 px-4 md:px-12">
        {/* Row 1 */}
        <div className="flex flex-wrap gap-4 mb-8 items-end">
          {/* Gif 1 — large */}
          <motion.div
            style={{ rotate: rotate1, width: "clamp(180px, 28vw, 360px)" }}
            className="relative overflow-hidden"
          >
            <img
              src="/videos/chud-vibing.gif"
              alt="Chud vibing"
              className="w-full bw-filter"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-white text-black text-center font-mono text-xs py-1 tracking-widest">
              VIBING (UNBOTHERED)
            </div>
          </motion.div>

          {/* Big rotated text block */}
          <div className="flex-1 min-w-[200px]">
            <p
              className="text-white font-mono text-xs tracking-[0.2em] leading-loose opacity-60 mb-4"
            >
              The chud has assessed the situation.<br />
              The situation is: over.<br />
              He does not know when. He does not care.<br />
              He is, however, vibing.
            </p>
            <div className="rotate-2 inline-block">
              <Badge variant="outline" className="border-white text-white font-mono tracking-widest text-[10px]">
                ASSESSMENT: ITS OVER
              </Badge>
            </div>
          </div>

          {/* Gif 2 — medium, rotated */}
          <motion.div
            style={{ rotate: -5, width: "clamp(140px, 22vw, 280px)" }}
            className="overflow-hidden"
          >
            <img
              src="/videos/what-if-it-wont.gif"
              alt="What if it won't"
              className="w-full bw-filter"
            />
          </motion.div>
        </div>

        <Separator className="bg-white/20 mb-8" />

        {/* Row 2 — more chaos */}
        <div className="flex flex-wrap gap-6 items-start">
          {/* Image — book of nothing */}
          <motion.div
            style={{ x: x2, rotate: -3, width: "clamp(100px, 18vw, 220px)" }}
            className="relative"
          >
            <img
              src="/images/book-of-nothing-happened.jpeg"
              alt="Book of Nothing Happened"
              className="w-full bw-filter"
            />
            <p className="mt-1 font-mono text-[9px] text-white/50 tracking-widest text-center">
              REQUIRED READING
            </p>
          </motion.div>

          {/* Chud music gif */}
          <div style={{ width: "clamp(160px, 25vw, 300px)" }}>
            <img
              src="/videos/chud-music-party.gif"
              alt="Chud music party"
              className="w-full bw-filter"
            />
          </div>

          {/* Error image */}
          <motion.div
            style={{ rotate: 2 }}
            className="relative flex-1 min-w-[200px] max-w-sm"
          >
            <img
              src="/images/error-404-happening-not-found.png"
              alt="Error 404 — Happening not found"
              className="w-full bw-filter"
            />
          </motion.div>
        </div>

        {/* Scattered small quote */}
        <div className="mt-12 text-right">
          <p
            className="font-display inline-block text-white rotate-1"
            style={{ fontSize: "clamp(1.2rem, 4vw, 3.5rem)", fontFamily: "var(--font-black-han-sans)" }}
          >
            "it was always over"
          </p>
          <br />
          <span className="font-mono text-[10px] text-white/30 tracking-[0.3em]">— The Chud, probably</span>
        </div>
      </div>

      {/* Floating absolutely positioned gif */}
      <div className="absolute top-8 right-[-20px] z-[5] opacity-40 pointer-events-none"
        style={{ width: "clamp(80px, 12vw, 160px)" }}>
        <img src="/videos/a-chud-does-not-concern-himself-with-what-happens.gif" alt="" className="w-full bw-filter" />
      </div>
    </section>
  )
}
