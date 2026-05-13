"use client"

import { useEffect, useRef } from "react"
import { MapPin, Phone, Clock } from "lucide-react"

const locations = [
  {
    name: "Sucursal Centro",
    address: "Blvd. Francisco I. Madero #1234, Centro, Culiacán",
    phone: "+52 667 123 4567",
    hours: "Lun - Dom: 1:00 PM - 11:00 PM",
    mapUrl: "https://maps.google.com"
  },
  {
    name: "Sucursal Tres Ríos",
    address: "Av. Álvaro Obregón #5678, Tres Ríos, Culiacán",
    phone: "+52 667 234 5678",
    hours: "Lun - Dom: 1:00 PM - 11:00 PM",
    mapUrl: "https://maps.google.com"
  },
  {
    name: "Sucursal Chapultepec",
    address: "Blvd. Enrique Sánchez Alonso #910, Chapultepec, Culiacán",
    phone: "+52 667 345 6789",
    hours: "Lun - Dom: 1:00 PM - 11:30 PM",
    mapUrl: "https://maps.google.com"
  },
]

export function Locations() {
  const sectionRef = useRef<HTMLDivElement>(null)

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

    const elements = sectionRef.current?.querySelectorAll(".scroll-animate")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="sucursales" ref={sectionRef} className="py-32 px-6 relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700">
            <span className="text-secondary text-sm tracking-[0.3em] uppercase">
              Encuéntranos
            </span>
          </div>
          <h2 className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-200 text-4xl md:text-5xl lg:text-6xl font-light mt-4 text-balance">
            Nuestras <span className="text-primary">Sucursales</span>
          </h2>
          <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-300 w-24 h-px bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mt-8" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {locations.map((location, index) => (
            <article
              key={location.name}
              className={`scroll-animate opacity-0 translate-y-8 transition-all duration-700 group`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="p-8 border border-border hover:border-primary/50 transition-all duration-500 h-full bg-card/50 hover:bg-card">
                <h3 className="text-xl font-light mb-6 text-secondary">
                  {location.name}
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                    <p className="text-foreground/70 text-sm leading-relaxed">
                      {location.address}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Phone size={18} className="text-primary flex-shrink-0" />
                    <a 
                      href={`tel:${location.phone.replace(/\s/g, '')}`}
                      className="text-foreground/70 text-sm hover:text-secondary transition-colors"
                    >
                      {location.phone}
                    </a>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Clock size={18} className="text-primary flex-shrink-0" />
                    <p className="text-foreground/70 text-sm">
                      {location.hours}
                    </p>
                  </div>
                </div>

                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm tracking-widest uppercase text-foreground/60 hover:text-secondary transition-colors duration-300 group"
                >
                  Ver en Mapa
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
