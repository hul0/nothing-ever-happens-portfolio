"use client"

import ScrollVelocity from "@/components/ScrollVelocity"

export function MarqueeStrip() {
  return (
    <div className="relative bg-white py-0 overflow-hidden">
      {/* Top strip — black bg, white text */}
      <div className="bg-black py-4">
        <ScrollVelocity
          texts={[
            "NOTHING EVER HAPPENS ★ ITS OVER ★ WEST HAS FALLEN ★",
            "NOTHING ★ WOULD YOU PLEASE LOOK AT THE TIME ★ NOTHING ★",
          ]}
          velocity={90}
          className="text-white font-display"
          scrollerClassName="!text-[clamp(2rem,5vw,4rem)] !font-black !tracking-widest"
          parallaxStyle={{ overflow: "hidden" }}
        />
      </div>

      {/* Bottom strip — white bg, black text — inverted */}
      <div className="bg-white py-4">
        <ScrollVelocity
          texts={[
            "NOTHING ★ ITS OVER ★ THE CHUD DOES NOT CARE ★",
            "WEST HAS FALLEN ★ NOTHING EVER HAPPENS ★ COPE ★",
          ]}
          velocity={70}
          className="text-black font-display"
          scrollerClassName="!text-[clamp(2rem,5vw,4rem)] !font-black !tracking-widest"
          parallaxStyle={{ overflow: "hidden" }}
        />
      </div>
    </div>
  )
}
