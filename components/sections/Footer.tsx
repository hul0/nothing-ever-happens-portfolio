"use client"

import { motion } from "motion/react"
import ScrollVelocity from "@/components/ScrollVelocity"

export function Footer() {
  return (
    <footer className="relative bg-black overflow-hidden">

      {/* Final ScrollVelocity — massive */}
      <div className="py-8 border-t border-white/10">
        <ScrollVelocity
          texts={[
            "NOTHING EVER HAPPENS · ITS OVER · WEST HAS FALLEN ·",
            "WOULD YOU PLEASE LOOK AT THE TIME · NOTHING · COPE ·",
          ]}
          velocity={80}
          className="text-white font-display"
          scrollerClassName="!text-[clamp(2.5rem,7vw,7rem)] !font-black !tracking-widest"
          parallaxStyle={{ overflow: "hidden" }}
        />
      </div>

      {/* Nature gif strip */}
      <div className="w-full overflow-hidden h-32 relative">
        <img
          src="/images/billions-must-love-nature.png"
          alt="Billions must love nature"
          className="w-full h-full object-cover bw-filter opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-6 px-6 flex flex-col sm:flex-row items-center justify-between gap-4">

        <motion.div
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="font-mono text-white/30 text-[10px] tracking-[0.4em] uppercase"
        >
          © Nothing Ever Happens — All Rights Irrelevant
        </motion.div>

        <div className="flex items-center gap-4">
          {/* Vibing gif — tiny */}
          <div style={{ width: "40px", height: "40px", overflow: "hidden" }}>
            <img
              src="/videos/chud-vibing.gif"
              alt="vibing"
              className="w-full h-full object-cover bw-filter"
            />
          </div>
          <span className="font-mono text-white/20 text-[10px] tracking-[0.3em]">
            THE CHUD ENDURES
          </span>
        </div>
      </div>
    </footer>
  )
}
