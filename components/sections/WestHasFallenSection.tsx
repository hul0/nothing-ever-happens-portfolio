"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import ProfileCard from "@/components/ProfileCard"
import CircularText from "@/components/CircularText"
import { Badge } from "@/components/ui/badge"

export function WestHasFallenSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1])
  const textX = useTransform(scrollYProgress, [0, 1], ["20%", "-5%"])

  return (
    <section
      ref={ref}
      id="west-has-fallen"
      className="relative min-h-screen bg-white overflow-hidden"
    >
      {/* Video background */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 z-0"
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover bw-filter opacity-15"
          src="/videos/chudjak-animated-west-has-fallen.mp4"
        />
      </motion.div>

      {/* West has fallen image — full bleed */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        <img
          src="/images/the-west-has-fallen-square.webp"
          alt="The West Has Fallen"
          className="w-full h-full object-cover bw-filter opacity-10"
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col min-h-screen">

        {/* Top — huge heading drifting */}
        <motion.div
          style={{ x: textX }}
          className="pt-16 px-4 md:px-10"
        >
          <h2
            className="font-display leading-none text-black whitespace-nowrap overflow-hidden"
            style={{ fontSize: "clamp(4rem, 14vw, 13rem)", fontFamily: "var(--font-black-han-sans)" }}
          >
            WEST
          </h2>
          <div className="flex items-center gap-4">
            <h2
              className="font-display leading-none text-black"
              style={{ fontSize: "clamp(4rem, 14vw, 13rem)", fontFamily: "var(--font-black-han-sans)" }}
            >
              HAS
            </h2>
            {/* Floating gif inside the heading */}
            <div className="opacity-80" style={{ width: "clamp(60px, 10vw, 140px)" }}>
              <img
                src="/videos/chud-egypt.gif"
                alt="Chud Egypt"
                className="w-full bw-filter"
              />
            </div>
          </div>
          <h2
            className="font-display leading-none text-black -mt-2 md:-mt-4"
            style={{ fontSize: "clamp(4rem, 14vw, 13rem)", fontFamily: "var(--font-black-han-sans)" }}
          >
            FALLEN
          </h2>
        </motion.div>

        {/* Middle — profile card + gifs */}
        <div className="flex-1 flex flex-col lg:flex-row gap-8 px-4 md:px-10 py-12 items-start">

          {/* Left — profile card */}
          <div className="flex-shrink-0">
            <ProfileCard
              avatarUrl="/images/chud-in-suit.jpeg"
              miniAvatarUrl="/images/chud-face-square.jpg"
              name="THE CHUD"
              title="Chief Nothing Officer"
              handle="chud"
              status="Unbothered"
              contactText="Don't"
              enableTilt={true}
              behindGlowEnabled={false}
              innerGradient="linear-gradient(145deg, #111111 0%, #333333 100%)"
            />
          </div>

          {/* Right — chaos block */}
          <div className="flex-1 relative min-h-[400px]">

            {/* Monarchy gif */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="absolute top-0 right-0"
              style={{ width: "clamp(180px, 32vw, 380px)" }}
            >
              <img
                src="/videos/monarchy-chud.gif"
                alt="Monarchy Chud"
                className="w-full bw-filter"
              />
            </motion.div>

            {/* Sacrifice gif — bottom left */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-0 left-4"
              style={{ width: "clamp(140px, 22vw, 280px)" }}
            >
              <img
                src="/videos/chuddha-sacrifice.gif"
                alt="Chuddha Sacrifice"
                className="w-full bw-filter"
              />
              <p className="font-mono text-[9px] text-black/50 tracking-widest mt-1 text-center">
                DAILY RITUAL
              </p>
            </motion.div>

            {/* Text block */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 max-w-xs">
              <Badge variant="outline" className="border-black text-black mb-3 font-mono tracking-widest text-[10px]">
                BREAKING NEWS
              </Badge>
              <p className="font-mono text-black text-xs leading-relaxed tracking-widest opacity-70">
                SOURCES CONFIRM:<br />
                The West has fallen.<br />
                The Chud: unbothered.<br />
                Nothing will be done.<br />
                Nothing ever happens.
              </p>
            </div>

            {/* Circular spinning text */}
            <div className="absolute bottom-0 right-0 z-10">
              <CircularText
                text="WEST HAS FALLEN · NOTHING EVER HAPPENS · "
                spinDuration={12}
                onHover="goBonkers"
                className="!text-black !text-[10px]"
              />
            </div>
          </div>
        </div>

        {/* Bottom marquee bar */}
        <div className="bg-black py-3">
          <div className="flex overflow-hidden whitespace-nowrap">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="flex whitespace-nowrap"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="text-white font-mono text-xs tracking-[0.3em] px-8">
                  WEST HAS FALLEN · COPE · THE CHUD ENDURES · NOTHING ·
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
