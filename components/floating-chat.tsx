"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, ChevronDown } from "lucide-react"

interface Message {
  id: number
  text: string
  from: "user" | "bot"
  time: string
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    text: "¡Bienvenido a El Monchos 667! 🍣 ¿En qué podemos ayudarte hoy?",
    from: "bot",
    time: now(),
  },
]

function now() {
  return new Date().toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
  })
}

const QUICK_REPLIES = [
  "Ver el menú",
  "Hacer una reservación"
]

export function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [hasUnread, setHasUnread] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-scroll al último mensaje
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, isOpen])

  // Focus input al abrir
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 400)
      setHasUnread(false)
    }
  }, [isOpen])

  const handleOpen = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setIsOpen(true)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const handleClose = () => {
    if (isAnimating) return
    setIsAnimating(true)
    // La animación de cierre corre, luego desmonta
    setTimeout(() => {
      setIsOpen(false)
      setIsAnimating(false)
    }, 400)
  }

  const sendMessage = (text: string) => {
    if (!text.trim()) return

    const userMsg: Message = {
      id: Date.now(),
      text: text.trim(),
      from: "user",
      time: now(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    // Respuesta automática del bot
    setTimeout(() => {
      setIsTyping(false)
      const botMsg: Message = {
        id: Date.now() + 1,
        text: getBotReply(text),
        from: "bot",
        time: now(),
      }
      setMessages((prev) => [...prev, botMsg])
    }, 1200)
  }

  const getBotReply = (msg: string): string => {
    const lower = msg.toLowerCase()
    if (lower.includes("menú") || lower.includes("menu") || lower.includes("platillo"))
      return "Puedes ver nuestro menú completo en la sección de Platillos 🍱. ¡Tenemos rolls únicos estilo Culiacán!"
    if (lower.includes("reserv"))
      return "Para reservar una mesa llámanos al +52 667 123 4567 o escríbenos al correo info@elmonchos667.mx 📞"
    if (lower.includes("horario") || lower.includes("hora"))
      return "Estamos abiertos de Lunes a Domingo de 1:00 PM a 11:00 PM 🕐"
    if (lower.includes("ubicaci") || lower.includes("direcci") || lower.includes("dónde") || lower.includes("donde"))
      return "Tenemos varias sucursales en Culiacán. Puedes verlas todas en la sección de Sucursales 📍"
    if (lower.includes("precio") || lower.includes("costo"))
      return "Nuestros precios varían por platillo. Te invitamos a revisar el menú para ver todas las opciones 💰"
    if (lower.includes("contacto") || lower.includes("sucursal"))
      return "Puedes contactarnos al +52 667 123 4567 o en info@elmonchos667.mx. ¡Con gusto te atendemos! ✉️"
    return "Gracias por tu mensaje. Un agente de El Monchos 667 te responderá pronto. También puedes llamarnos al +52 667 123 4567 🍣"
  }

  return (
    <>
      {/* ── Chat panel ─────────────────────────────────────────── */}
      <div
        aria-hidden={!isOpen}
        className={`
          fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)]
          flex flex-col overflow-hidden
          border border-[var(--secondary)]/30
          shadow-2xl shadow-black/60
          transition-all duration-400 ease-out
          ${isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-6 scale-95 pointer-events-none"
          }
        `}
        style={{ height: "480px", background: "var(--card)" }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{
            borderColor: "color-mix(in oklch, var(--secondary) 25%, transparent)",
            background:
              "linear-gradient(135deg, var(--background) 0%, color-mix(in oklch, var(--card) 80%, var(--secondary) 5%) 100%)",
          }}
        >
          <div className="flex items-center gap-3">
            {/* Avatar / status */}
            <div className="relative">
              <div
                className="w-9 h-9 flex items-center justify-center text-base"
                style={{
                  background:
                    "linear-gradient(135deg, var(--primary) 0%, color-mix(in oklch, var(--primary) 60%, var(--secondary) 40%) 100%)",
                }}
              >
                🍣
              </div>
              <span
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                style={{
                  background: "#22c55e",
                  borderColor: "var(--card)",
                }}
              />
            </div>

            <div>
              <p
                className="text-sm font-semibold tracking-wide"
                style={{ color: "var(--foreground)" }}
              >
                El Monchos 667
              </p>
              <p className="text-[11px] tracking-widest uppercase" style={{ color: "var(--secondary)" }}>
                En línea · responde rápido
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 transition-colors duration-200 rounded"
            style={{ color: "var(--muted-foreground)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--secondary)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted-foreground)")}
            aria-label="Cerrar chat"
          >
            <X size={18} />
          </button>
        </div>

        {/* Decorative gold line */}
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, var(--secondary) 30%, var(--secondary) 70%, transparent 100%)",
            opacity: 0.4,
          }}
        />

        {/* Messages */}
        <div
          className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
          style={{ scrollbarWidth: "thin", scrollbarColor: "var(--muted) transparent" }}
        >
          {messages.map((msg, i) => (
            <div
              key={msg.id}
              className={`flex gap-2 items-end ${msg.from === "user" ? "flex-row-reverse" : "flex-row"}`}
              style={{
                animation: `slideIn 0.3s ease-out ${i === messages.length - 1 ? "0s" : "0s"} both`,
              }}
            >
              {msg.from === "bot" && (
                <div
                  className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-sm"
                  style={{
                    background: "var(--muted)",
                    border: "1px solid color-mix(in oklch, var(--secondary) 30%, transparent)",
                  }}
                >
                  🍣
                </div>
              )}
              <div className={`max-w-[75%] flex flex-col gap-1 ${msg.from === "user" ? "items-end" : "items-start"}`}>
                <div
                  className="px-4 py-2.5 text-sm leading-relaxed"
                  style={
                    msg.from === "user"
                      ? {
                          background:
                            "linear-gradient(135deg, var(--primary) 0%, color-mix(in oklch, var(--primary) 80%, var(--secondary) 20%) 100%)",
                          color: "var(--primary-foreground)",
                          borderRadius: "12px 12px 2px 12px",
                        }
                      : {
                          background: "var(--muted)",
                          color: "var(--foreground)",
                          border: "1px solid color-mix(in oklch, var(--border) 60%, transparent)",
                          borderRadius: "12px 12px 12px 2px",
                        }
                  }
                >
                  {msg.text}
                </div>
                <span className="text-[10px] tracking-wide px-1" style={{ color: "var(--muted-foreground)" }}>
                  {msg.time}
                </span>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-2 items-end">
              <div
                className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-sm"
                style={{ background: "var(--muted)", border: "1px solid color-mix(in oklch, var(--secondary) 30%, transparent)" }}
              >
                🍣
              </div>
              <div
                className="px-4 py-3 flex gap-1.5 items-center"
                style={{
                  background: "var(--muted)",
                  border: "1px solid color-mix(in oklch, var(--border) 60%, transparent)",
                  borderRadius: "12px 12px 12px 2px",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: "var(--secondary)",
                      animation: `bounce 1s ease-in-out ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick replies */}
        <div
          className="px-4 pb-2 flex gap-2 overflow-x-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {QUICK_REPLIES.map((reply) => (
            <button
              key={reply}
              onClick={() => sendMessage(reply)}
              className="flex-shrink-0 px-3 py-1.5 text-[11px] tracking-wider uppercase transition-all duration-200"
              style={{
                border: "1px solid color-mix(in oklch, var(--secondary) 40%, transparent)",
                color: "var(--secondary)",
                background: "transparent",
                borderRadius: "2px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "color-mix(in oklch, var(--secondary) 15%, transparent)"
                e.currentTarget.style.borderColor = "var(--secondary)"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent"
                e.currentTarget.style.borderColor = "color-mix(in oklch, var(--secondary) 40%, transparent)"
              }}
            >
              {reply}
            </button>
          ))}
        </div>

        {/* Input */}
        <div
          className="px-4 pb-4 pt-2 border-t flex gap-3 items-center"
          style={{ borderColor: "color-mix(in oklch, var(--border) 60%, transparent)" }}
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
            placeholder="Escribe un mensaje..."
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-sm"
            style={{
              color: "var(--foreground)",
              caretColor: "var(--secondary)",
            }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            className="p-2 transition-all duration-200 flex-shrink-0"
            style={{
              background: input.trim()
                ? "linear-gradient(135deg, var(--primary) 0%, color-mix(in oklch, var(--primary) 70%, var(--secondary) 30%) 100%)"
                : "var(--muted)",
              color: input.trim() ? "var(--primary-foreground)" : "var(--muted-foreground)",
              borderRadius: "2px",
              cursor: input.trim() ? "pointer" : "not-allowed",
            }}
            aria-label="Enviar mensaje"
          >
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* ── Toggle button ──────────────────────────────────────── */}
      <button
        onClick={isOpen ? handleClose : handleOpen}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 flex items-center justify-center shadow-xl transition-all duration-300"
        style={{
          background: isOpen
            ? "var(--muted)"
            : "linear-gradient(135deg, var(--primary) 0%, color-mix(in oklch, var(--primary) 60%, var(--secondary) 40%) 100%)",
          border: "1px solid color-mix(in oklch, var(--secondary) 40%, transparent)",
          color: "var(--primary-foreground)",
          transform: isOpen ? "scale(0.95)" : "scale(1)",
        }}
        onMouseEnter={(e) => {
          if (!isOpen) e.currentTarget.style.transform = "scale(1.08)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = isOpen ? "scale(0.95)" : "scale(1)"
        }}
        aria-label={isOpen ? "Cerrar chat" : "Abrir chat"}
      >
        {/* Icono con transición */}
        <span
          className="absolute transition-all duration-300"
          style={{
            opacity: isOpen ? 1 : 0,
            transform: isOpen ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0.5)",
          }}
        >
          <ChevronDown size={22} />
        </span>
        <span
          className="absolute transition-all duration-300"
          style={{
            opacity: isOpen ? 0 : 1,
            transform: isOpen ? "rotate(90deg) scale(0.5)" : "rotate(0deg) scale(1)",
          }}
        >
          <MessageCircle size={22} />
        </span>

        {/* Notificación unread */}
        {hasUnread && !isOpen && (
          <span
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
            style={{
              background: "var(--secondary)",
              color: "var(--secondary-foreground)",
              animation: "pulse 2s ease-in-out infinite",
            }}
          >
            1
          </span>
        )}
      </button>

      {/* ── Global keyframes ───────────────────────────────────── */}
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0);    opacity: 0.5; }
          50%       { transform: translateY(-5px); opacity: 1;   }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1);    box-shadow: 0 0 0 0   color-mix(in oklch, var(--secondary) 60%, transparent); }
          50%       { transform: scale(1.1); box-shadow: 0 0 0 6px color-mix(in oklch, var(--secondary) 0%,  transparent); }
        }
      `}</style>
    </>
  )
}
