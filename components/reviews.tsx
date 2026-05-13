"use client"

import { useEffect, useRef, useState } from "react"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"

const reviews = [
  {
    name: "María González",
    rating: 5,
    text: "El mejor sushi que he probado en Culiacán. La frescura de los ingredientes y la atención son incomparables. El ambiente es elegante y acogedor.",
    date: "Hace 2 semanas"
  },
  {
    name: "Carlos Mendoza",
    rating: 5,
    text: "Una experiencia gastronómica de primer nivel. El Roll Dragón Imperial es una obra de arte. Definitivamente mi lugar favorito para celebrar ocasiones especiales.",
    date: "Hace 1 mes"
  },
  {
    name: "Ana Sofía Pérez",
    rating: 5,
    text: "Increíble fusión de sabores. El sushi estilo Culiacán es único y delicioso. El servicio es impecable y el ambiente muy sofisticado.",
    date: "Hace 3 semanas"
  },
  {
    name: "Roberto Sánchez",
    rating: 5,
    text: "Cada visita es una nueva experiencia. Los platillos siempre superan mis expectativas. El chef tiene un talento extraordinario.",
    date: "Hace 1 semana"
  },
]

export function Reviews() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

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

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  return (
    <section id="resenas" ref={sectionRef} className="py-32 px-6 relative bg-card">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 text-primary/10">
        <Quote size={120} />
      </div>
      <div className="absolute bottom-10 right-10 text-primary/10 rotate-180">
        <Quote size={80} />
      </div>
      
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700">
            <span className="text-secondary text-sm tracking-[0.3em] uppercase">
              Testimonios
            </span>
          </div>
          <h2 className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-200 text-4xl md:text-5xl lg:text-6xl font-light mt-4 text-balance">
            Lo Que Dicen <span className="text-primary">Nuestros Clientes</span>
          </h2>
          <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-300 w-24 h-px bg-gradient-to-r from-transparent via-secondary to-transparent mx-auto mt-8" />
        </div>

        <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 delay-400 relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {reviews.map((review, index) => (
                <div 
                  key={index}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="text-center py-12 px-6 md:px-16">
                    <div className="flex justify-center gap-1 mb-8">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={20} className="fill-secondary text-secondary" />
                      ))}
                    </div>
                    <blockquote className="text-xl md:text-2xl font-light leading-relaxed text-foreground/80 mb-8 italic">
                      &ldquo;{review.text}&rdquo;
                    </blockquote>
                    <div className="w-16 h-px bg-primary mx-auto mb-6" />
                    <cite className="not-italic">
                      <span className="block text-foreground font-medium">{review.name}</span>
                      <span className="block text-foreground/50 text-sm mt-1">{review.date}</span>
                    </cite>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-6 mt-8">
            <button
              onClick={prevReview}
              className="p-3 border border-foreground/20 hover:border-secondary hover:text-secondary transition-all duration-300"
              aria-label="Reseña anterior"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-secondary w-6" : "bg-foreground/30"
                  }`}
                  aria-label={`Ir a reseña ${index + 1}`}
                />
              ))}
            </div>
            <button
              onClick={nextReview}
              className="p-3 border border-foreground/20 hover:border-secondary hover:text-secondary transition-all duration-300"
              aria-label="Siguiente reseña"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
