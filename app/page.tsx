import { HeroSection } from "@/components/sections/HeroSection"
import { MarqueeStrip } from "@/components/sections/MarqueeStrip"
import { ItsOverSection } from "@/components/sections/ItsOverSection"
import { WestHasFallenSection } from "@/components/sections/WestHasFallenSection"
import { LookAtTheTimeSection } from "@/components/sections/LookAtTheTimeSection"
import { NothingSection } from "@/components/sections/NothingSection"
import { Footer } from "@/components/sections/Footer"

export default function Page() {
  return (
    <main className="relative">
      <HeroSection />
      <MarqueeStrip />
      <ItsOverSection />
      <WestHasFallenSection />
      <LookAtTheTimeSection />
      <NothingSection />
      <Footer />
    </main>
  )
}
