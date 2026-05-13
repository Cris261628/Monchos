"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, ChevronDown } from "lucide-react"

interface Message {
  id: number
  text: string
  from: "user" | "bot"
  time: string
}

function now() {
  return new Date().toLocaleTimeString("es-MX", {
    hour: "2-digit",
    minute: "2-digit",
  })
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    text: "¡Bienvenido a El Monchos 667! 🍣 ¿En qué podemos ayudarte hoy?",
    from: "bot",
    time: now(),
  },
]

const QUICK_REPLIES = [
  "Ver el menú",
  "Hacer una reservación",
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

  // Auto-scroll
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
      })
    }
  }, [messages, isOpen])

  // Focus input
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

    setTimeout(() => {
      setIsAnimating(false)
    }, 500)
  }

  const handleClose = () => {
    if (isAnimating) return

    setIsAnimating(true)

    setTimeout(() => {
      setIsOpen(false)
      setIsAnimating(false)
    }, 400)
  }

  // IA MESSAGE
  const sendMessage = async (text: string) => {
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

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
        }),
      })

      const data = await response.json()

      setIsTyping(false)

      const botMsg: Message = {
        id: Date.now() + 1,
        text: data.reply || "No pude responder.",
        from: "bot",
        time: now(),
      }

      setMessages((prev) => [...prev, botMsg])
    } catch (error) {
      console.error(error)

      setIsTyping(false)

      const errorMsg: Message = {
        id: Date.now() + 1,
        text: "Ocurrió un error al conectar con la IA.",
        from: "bot",
        time: now(),
      }

      setMessages((prev) => [...prev, errorMsg])
    }
  }

  return (
    <>
      {/* CHAT */}
      <div
        aria-hidden={!isOpen}
        className={`
          fixed bottom-24 right-6 z-50
          w-[360px]
          max-w-[calc(100vw-2rem)]
          flex flex-col overflow-hidden
          border border-[var(--secondary)]/30
          shadow-2xl shadow-black/60
          transition-all duration-400 ease-out
          ${
            isOpen
              ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
              : "opacity-0 translate-y-6 scale-95 pointer-events-none"
          }
        `}
        style={{
          height: "480px",
          background: "var(--card)",
        }}
      >
        {/* HEADER */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{
            borderColor:
              "color-mix(in oklch, var(--secondary) 25%, transparent)",
            background:
              "linear-gradient(135deg, var(--background) 0%, color-mix(in oklch, var(--card) 80%, var(--secondary) 5%) 100%)",
          }}
        >
          <div className="flex items-center gap-3">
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
                style={{
                  color: "var(--foreground)",
                }}
              >
                El Monchos 667
              </p>

              <p
                className="text-[11px] tracking-widest uppercase"
                style={{
                  color: "var(--secondary)",
                }}
              >
                En línea · responde rápido
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 transition-colors duration-200 rounded"
            style={{
              color: "var(--muted-foreground)",
            }}
            aria-label="Cerrar chat"
          >
            <X size={18} />
          </button>
        </div>

        {/* MENSAJES */}
        <div
          className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: "var(--muted) transparent",
          }}
        >
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2 items-end ${
                msg.from === "user"
                  ? "flex-row-reverse"
                  : "flex-row"
              }`}
            >
              {msg.from === "bot" && (
                <div
                  className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-sm"
                  style={{
                    background: "var(--muted)",
                  }}
                >
                  🍣
                </div>
              )}

              <div
                className={`max-w-[75%] flex flex-col gap-1 ${
                  msg.from === "user"
                    ? "items-end"
                    : "items-start"
                }`}
              >
                <div
                  className="px-4 py-2.5 text-sm leading-relaxed"
                  style={
                    msg.from === "user"
                      ? {
                          background:
                            "linear-gradient(135deg, var(--primary) 0%, color-mix(in oklch, var(--primary) 80%, var(--secondary) 20%) 100%)",
                          color: "var(--primary-foreground)",
                          borderRadius:
                            "12px 12px 2px 12px",
                        }
                      : {
                          background: "var(--muted)",
                          color: "var(--foreground)",
                          borderRadius:
                            "12px 12px 12px 2px",
                        }
                  }
                >
                  {msg.text}
                </div>

                <span
                  className="text-[10px] tracking-wide px-1"
                  style={{
                    color: "var(--muted-foreground)",
                  }}
                >
                  {msg.time}
                </span>
              </div>
            </div>
          ))}

          {/* TYPING */}
          {isTyping && (
            <div className="flex gap-2 items-end">
              <div
                className="w-7 h-7 flex items-center justify-center text-sm"
                style={{
                  background: "var(--muted)",
                }}
              >
                🍣
              </div>

              <div
                className="px-4 py-3 flex gap-1.5 items-center"
                style={{
                  background: "var(--muted)",
                  borderRadius:
                    "12px 12px 12px 2px",
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: "var(--secondary)",
                      animation:
                        `bounce 1s ease-in-out ${i * 0.2}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* QUICK REPLIES */}
        <div
          className="px-4 pb-2 flex gap-2 overflow-x-auto"
        >
          {QUICK_REPLIES.map((reply) => (
            <button
              key={reply}
              onClick={() => sendMessage(reply)}
              className="flex-shrink-0 px-3 py-1.5 text-[11px] tracking-wider uppercase"
              style={{
                border:
                  "1px solid color-mix(in oklch, var(--secondary) 40%, transparent)",
                color: "var(--secondary)",
                background: "transparent",
                borderRadius: "2px",
              }}
            >
              {reply}
            </button>
          ))}
        </div>

        {/* INPUT */}
        <div
          className="px-4 pb-4 pt-2 border-t flex gap-3 items-center"
          style={{
            borderColor:
              "color-mix(in oklch, var(--border) 60%, transparent)",
          }}
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && sendMessage(input)
            }
            placeholder="Escribe un mensaje..."
            className="flex-1 bg-transparent text-sm outline-none"
            style={{
              color: "var(--foreground)",
              caretColor: "var(--secondary)",
            }}
          />

          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim()}
            className="p-2 transition-all duration-200"
            style={{
              background: input.trim()
                ? "linear-gradient(135deg, var(--primary) 0%, color-mix(in oklch, var(--primary) 70%, var(--secondary) 30%) 100%)"
                : "var(--muted)",
              color: input.trim()
                ? "var(--primary-foreground)"
                : "var(--muted-foreground)",
              borderRadius: "2px",
            }}
          >
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* BOTÓN */}
      <button
        onClick={isOpen ? handleClose : handleOpen}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 flex items-center justify-center shadow-xl transition-all duration-300"
        style={{
          background: isOpen
            ? "var(--muted)"
            : "linear-gradient(135deg, var(--primary) 0%, color-mix(in oklch, var(--primary) 60%, var(--secondary) 40%) 100%)",
          color: "var(--primary-foreground)",
        }}
      >
        {isOpen ? (
          <ChevronDown size={22} />
        ) : (
          <MessageCircle size={22} />
        )}

        {hasUnread && !isOpen && (
          <span
            className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
            style={{
              background: "var(--secondary)",
              color: "var(--secondary-foreground)",
            }}
          >
            1
          </span>
        )}
      </button>

      {/* ANIMACIONES */}
      <style>{`
        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
            opacity: 0.5;
          }

          50% {
            transform: translateY(-5px);
            opacity: 1;
          }
        }
      `}</style>
    </>
  )
}