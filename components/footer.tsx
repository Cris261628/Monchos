"use client"

import Image from "next/image"
import Link from "next/link"
import { Instagram, Facebook, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer id="contacto" className="py-20 px-6 bg-card border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo & Description */}
          <div className="lg:col-span-2">
            <Image
              src="/logo.png"
              alt="El Monchos 667"
              width={180}
              height={90}
              className="mb-6"
            />
            <p className="text-foreground/60 leading-relaxed max-w-md">
              Desde Culiacán para el mundo, llevamos la pasión por el sushi a otro nivel. 
              Una fusión única de sabores que celebra nuestra cultura y tradición.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-secondary text-sm tracking-widest uppercase mb-6">
              Navegación
            </h4>
            <nav className="space-y-3">
              <Link href="#inicio" className="block text-foreground/60 hover:text-foreground transition-colors text-sm">
                Inicio
              </Link>
              <Link href="#platillos" className="block text-foreground/60 hover:text-foreground transition-colors text-sm">
                Platillos
              </Link>
              <Link href="#resenas" className="block text-foreground/60 hover:text-foreground transition-colors text-sm">
                Reseñas
              </Link>
              <Link href="#sucursales" className="block text-foreground/60 hover:text-foreground transition-colors text-sm">
                Sucursales
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-secondary text-sm tracking-widest uppercase mb-6">
              Contacto
            </h4>
            <div className="space-y-3">
              <a 
                href="tel:+526671234567" 
                className="flex items-center gap-3 text-foreground/60 hover:text-foreground transition-colors text-sm"
              >
                <Phone size={16} />
                +52 667 123 4567
              </a>
              <p className="text-foreground/60 text-sm">
                info@elmonchos667.mx
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="p-2 border border-foreground/20 hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 border border-foreground/20 hover:border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-foreground/40 text-sm">
            © 2026 El Monchos 667. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-foreground/40 text-sm">
            <a href="#" className="hover:text-foreground transition-colors">
              Términos y Condiciones
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
