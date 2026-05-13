import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { Dishes } from "@/components/dishes"
import { Reviews } from "@/components/reviews"
import { Locations } from "@/components/locations"
import { Footer } from "@/components/footer"
import { FloatingChat } from "@/components/floating-chat"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <Dishes />
      <Reviews />
      <Locations />
      <Footer />
      <FloatingChat /> 
    </main>
  )
}
