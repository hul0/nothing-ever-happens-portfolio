"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import ScrollVelocity from "@/components/ScrollVelocity"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

// Skills / achievements — the chud kind
const CHUD_SKILLS = [
  { label: "Doing Nothing", level: "MASTERY" },
  { label: "Watching Events Not Happen", level: "GRANDMASTER" },
  { label: "Coping", level: "N/A" },
  { label: "Seething", level: "MYTHIC" },
  { label: "Being Unbothered", level: "TRANSCENDENT" },
  { label: "Caring About Jobs", level: "0%" },
  { label: "Social Skills", level: "IRRELEVANT" },
  { label: "Knowing Nothing Ever Happens", level: "∞" },
]

export function NothingSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const bigTextY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"])
  const imgX = useTransform(scrollYProgress, [0, 1], ["-5%", "10%"])

  return (
    <section
      ref={ref}
      id="nothing"
      className="relative min-h-screen bg-white overflow-hidden"
    >
      {/* Crying river gif — big background element */}
      <div className="absolute right-0 top-0 bottom-0 z-0 opacity-15 overflow-hidden w-1/2">
        <img
          src="/videos/chud-crying-river.gif"
          alt=""
          className="w-full h-full object-cover bw-filter"
        />
      </div>

      {/* Top marquee */}
      <div className="bg-black py-3">
        <ScrollVelocity
          texts={["NOTHING · NOTHING · NOTHING · NOTHING · NOTHING ·"]}
          velocity={120}
          className="text-white font-display"
          scrollerClassName="!text-[clamp(1.5rem,4vw,3.5rem)] !font-black !tracking-[0.2em]"
        />
      </div>

      <div className="relative z-10 py-16 px-4 md:px-10">

        {/* NOTHING heading — massive */}
        <motion.div style={{ y: bigTextY }}>
          <h2
            className="font-display text-black leading-none select-none mb-6"
            style={{ fontSize: "clamp(7rem, 30vw, 26rem)", fontFamily: "var(--font-black-han-sans)", letterSpacing: "-0.04em" }}
          >
            NOTHING
          </h2>
        </motion.div>

        <Separator className="bg-black mb-12" />

        {/* Main content row */}
        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* Left — skills table */}
          <div className="flex-1">
            <p className="font-mono text-black/50 text-[10px] tracking-[0.4em] mb-6 uppercase">
              DOCUMENTED CAPABILITIES
            </p>

            <div className="space-y-0 border-t border-black/20">
              {CHUD_SKILLS.map((skill, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center py-3 border-b border-black/10 group"
                >
                  <span className="font-mono text-black text-xs tracking-widest group-hover:font-bold transition-all">
                    {skill.label}
                  </span>
                  <span className="font-mono text-black/60 text-xs tracking-widest">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-mono text-black/30 text-[9px] tracking-widest mt-4">
              *Data subject to change. Nothing will change.
            </p>
          </div>

          {/* Right — image chaos */}
          <div className="flex-1 relative">

            {/* Meditation image */}
            <motion.div
              style={{ x: imgX, width: "clamp(200px, 40vw, 450px)" }}
              className="mb-6"
            >
              <img
                src="/images/take-rest-king-its-summer.png"
                alt="Take rest king, it's summer"
                className="w-full bw-filter"
              />
            </motion.div>

            {/* Knowledge image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rotate-3 inline-block"
              style={{ width: "clamp(160px, 28vw, 340px)" }}
            >
              <img
                src="/images/i-need-more-knowledge.png"
                alt="I need more knowledge"
                className="w-full bw-filter"
              />
            </motion.div>

            {/* Billions must read */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-4 right-0 -rotate-4"
              style={{ width: "clamp(100px, 16vw, 200px)" }}
            >
              <img
                src="/images/billions-must-read.jpeg"
                alt="Billions must read"
                className="w-full bw-filter"
              />
              <Badge
                variant="outline"
                className="border-black text-black font-mono text-[9px] tracking-widest mt-1 w-full justify-center"
              >
                REQUIRED
              </Badge>
            </motion.div>
          </div>
        </div>

        {/* Bottom statement */}
        <div className="mt-24 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-black/40 text-xs tracking-[0.5em] uppercase"
          >
            He has assessed everything. His conclusion:
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-[3px] bg-black my-4 origin-left"
          />
          <h3
            className="font-display text-black"
            style={{ fontSize: "clamp(2rem, 8vw, 8rem)", fontFamily: "var(--font-black-han-sans)" }}
          >
            NOTHING EVER HAPPENS
          </h3>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="h-[3px] bg-black mt-4 origin-right"
          />
        </div>
      </div>
    </section>
  )
}
