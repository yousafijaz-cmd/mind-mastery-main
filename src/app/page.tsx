import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/sections/Hero"
import { StatsBar } from "@/components/sections/StatsBar"
import { Approach } from "@/components/sections/Approach"
import { HelpWith } from "@/components/sections/HelpWith"
import { SessionSeries } from "@/components/sections/SessionSeries"
import { About } from "@/components/sections/About"
import { Credentials } from "@/components/sections/Credentials"
import { Testimonials } from "@/components/sections/Testimonials"
import { Course } from "@/components/sections/Course"
import { Pricing } from "@/components/sections/Pricing"
import { Media } from "@/components/sections/Media"
import { Visit } from "@/components/sections/Visit"
import { Register } from "@/components/sections/Register"
import { Footer } from "@/components/sections/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <Hero />
      <StatsBar />
      <Approach />
      <HelpWith />
      <SessionSeries />
      <About />
      <Credentials />
      <Testimonials />
      <Course />
      <Pricing />
      <Media />
      <Visit />
      <Register />
      <Footer />
    </div>
  )
}
