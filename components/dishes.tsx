"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"

const dishes = [
  {
    name: "Roll Dragón Imperial",
    description: "Anguila, aguacate, pepino, cubierto con salmón y salsa unagi",
    price: "$285",
    image: "/images/sushi-1.jpg",
    tag: "Especialidad"
  },
  {
    name: "Sashimi Premium",
    description: "Selección de cortes frescos de atún, salmón y hamachi",
    price: "$350",
    image: "/images/sushi-2.jpg",
    tag: "Chef Recomienda"
  },
  {
    name: "Roll Culiacán 667",
    description: "Camarón tempura, queso crema, aguacate con topping especial",
    price: "$245",
    image: "/images/sushi-3.jpg",
    tag: "Signature"
  },
]

export function Dishes() {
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
    <section id="platillos" ref={sectionRef} className="py-32 px-6 relative">
      {/* Decorative line */}
      <div className="absolute left-1/2 top-0 w-px h-20 bg-gradient-to-b from-transparent via-secondary/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700">
            <span className="text-secondary text-sm tracking-[0.3em] uppercase">
              Nuestra Carta
            </span>
          </div>
          <h2 className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-200 text-4xl md:text-5xl lg:text-6xl font-light mt-4 text-balance">
            Platillos <span className="text-primary">Exclusivos</span>
          </h2>
          <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-300 w-24 h-px bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mt-8" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish, index) => (
            <article
              key={dish.name}
              className={`scroll-animate opacity-0 translate-y-8 transition-all duration-700 group cursor-pointer`}
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              <div className="relative overflow-hidden aspect-[4/3] mb-6">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs tracking-widest uppercase">
                    {dish.tag}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="text-secondary text-2xl font-light">{dish.price}</span>
                </div>
              </div>
              <h3 className="text-xl font-light mb-2 group-hover:text-secondary transition-colors duration-300">
                {dish.name}
              </h3>
              <p className="text-foreground/60 text-sm leading-relaxed">
                {dish.description}
              </p>
              <div className="mt-4 w-0 h-px bg-secondary group-hover:w-full transition-all duration-500" />
            </article>
          ))}
        </div>

        <div className="text-center mt-16 scroll-animate opacity-0 translate-y-8 transition-all duration-700">
          <a
            href="#"
            className="inline-flex items-center gap-3 text-secondary hover:text-foreground transition-colors duration-300 text-sm tracking-widest uppercase"
          >
            Ver Menú Completo
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
