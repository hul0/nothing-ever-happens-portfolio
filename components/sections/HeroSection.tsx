"use client"

import { useRef, useState } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import LetterGlitch from "@/components/LetterGlitch"
import { Badge } from "@/components/ui/badge"
import { RxDoubleArrowDown } from "react-icons/rx"

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [shushed, setShushed] = useState(false)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-screen min-h-[100svh] overflow-hidden bg-black flex items-center justify-center"
      onClick={() => setShushed(v => !v)}
    >
      {/* LetterGlitch background */}
      {/* <div className="absolute inset-0 z-0 opacity-30">
        <LetterGlitch
          glitchColors={["#ffffff", "#888888", "#333333"]}
          glitchSpeed={60}
          centerVignette={false}
          outerVignette={true}
          smooth={true}
          characters="NOTHINGEVERHAPPENS"
        />
      </div> */}

      {/* Video loop — muted, autoplay */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-[1] opacity-20 mix-blend-luminosity bw-filter"
        src="/videos/chudjak-animated-west-has-fallen.mp4"
      />

      {/* Scattered absolute badges */}
      <div className="absolute top-6 left-6 z-20">
        <Badge variant="outline" className="text-white border-white font-mono text-xs tracking-widest">
          EST. NEVER
        </Badge>
      </div>
      <div className="absolute top-6 right-6 z-20 rotate-3">
        <Badge variant="outline" className="text-white border-white font-mono text-xs tracking-widest">
          PORTFOLIO v0.0
        </Badge>
      </div>
      <div className="absolute bottom-24 right-8 z-20 -rotate-6">
        <Badge variant="outline" className="text-white border-white font-mono text-xs tracking-widest">
          CHUD CERTIFIED™
        </Badge>
      </div>



      {/* Shush gif — hidden until clicked */}
      {shushed && (
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={e => { e.stopPropagation(); setShushed(false) }}
        >
          <img
            src="/videos/chud-shush.gif"
            alt="Shush"
            className="max-w-xs w-full bw-filter"
          />
          <p className="absolute bottom-12 text-white font-mono text-xs tracking-widest">
            CLICK TO DISMISS
          </p>
        </motion.div>
      )}

      {/* Scroll hint */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/60 font-mono text-xs tracking-[0.4em] uppercase select-none"
      >
        <span>scroll if you want · nothing awaits</span>
        <RxDoubleArrowDown className="text-2xl" />
      </motion.div>



      {/* Chud face — absolutely positioned */}
      <motion.img
        src="/images/chud-face-square.jpg"
        alt="Chud"
        className="absolute bottom-0 right-0 w-32 h-32 object-cover bw-filter opacity-60 z-[5]"
        style={{ mixBlendMode: "screen" }}
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 0.6 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      />
    </section>
  )
}
