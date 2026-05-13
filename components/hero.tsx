"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = heroRef.current?.querySelectorAll(".scroll-animate")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/restaurant.jpg"
          alt="El Monchos 667 Restaurant"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 border border-secondary/20 rotate-45 animate-pulse" />
      <div className="absolute bottom-32 right-16 w-24 h-24 border border-primary/30 rotate-12" />
      <div className="absolute top-1/3 right-1/4 w-px h-32 bg-gradient-to-b from-transparent via-secondary/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-1000 delay-200">
          <span className="inline-block text-secondary text-sm tracking-[0.3em] uppercase mb-6 animate-shimmer">
            Sushi Estilo Culiacán
          </span>
        </div>

        <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-1000 delay-400">
          <Image
            src="/logo.png"
            alt="El Monchos 667"
            width={400}
            height={200}
            className="mx-auto mb-8"
          />
        </div>

        <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-1000 delay-600">
          <p className="text-foreground/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Una experiencia gastronómica única donde la tradición japonesa se fusiona con el sabor auténtico de Culiacán
          </p>
        </div>

        <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-1000 delay-800 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#platillos"
            className="group px-10 py-4 bg-primary text-primary-foreground text-sm tracking-widest uppercase hover:bg-primary/90 transition-all duration-500 border border-secondary/30 hover:border-secondary/60 hover:shadow-lg hover:shadow-primary/20"
          >
            <span className="group-hover:tracking-[0.2em] transition-all duration-300">
              Ver Menú
            </span>
          </a>
          <a
            href="#sucursales"
            className="group px-10 py-4 bg-transparent text-foreground text-sm tracking-widest uppercase border border-foreground/30 hover:border-secondary hover:text-secondary transition-all duration-500"
          >
            <span className="group-hover:tracking-[0.2em] transition-all duration-300">
              Visítanos
            </span>
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-foreground/40 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-secondary/60 to-transparent" />
      </div>
    </section>
  )
}
