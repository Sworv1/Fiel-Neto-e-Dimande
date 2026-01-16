"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 768 ||
          /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent),
      )
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (data.success) {
        setSubmitStatus("success")
        setFormData({ nome: "", email: "", telefone: "", mensagem: "" })
        setTimeout(() => setSubmitStatus("idle"), 5000)
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      <header className="fixed w-full z-50 py-3 md:py-4 bg-black/90 backdrop-blur-xl border-b border-white/5">
        <div className="container mx-auto px-4 md:px-6 lg:px-12 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-9 h-9 md:w-12 md:h-12 flex items-center justify-center">
              <Image
                src="/images/logo-transparent.png"
                alt="Fiel Neto e Dimande"
                width={48}
                height={48}
                className="object-contain transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          </Link>

          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10">
            <Link
              href="/"
              className="nav-link text-white/70 hover:text-white text-[10px] uppercase tracking-widest font-semibold transition-colors"
            >
              Início
            </Link>
            <Link
              href="/servicos"
              className="nav-link text-white/70 hover:text-white text-[10px] uppercase tracking-widest font-semibold transition-colors"
            >
              Serviços
            </Link>
            <Link
              href="/projetos"
              className="nav-link text-white/70 hover:text-white text-[10px] uppercase tracking-widest font-semibold transition-colors"
            >
              Projetos
            </Link>
            <Link
              href="/contato"
              className="bg-[#D4AF37] text-black px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest"
            >
              Contactar
            </Link>
          </nav>

          <button
            className="lg:hidden text-[#D4AF37] p-2 z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 top-0 left-0 w-full h-screen bg-black/98 backdrop-blur-xl z-40">
            <nav className="flex flex-col items-center justify-center h-full space-y-8 px-6">
              <Link
                href="/"
                className="text-white hover:text-[#D4AF37] text-lg uppercase tracking-widest font-semibold transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Início
              </Link>
              <Link
                href="/servicos"
                className="text-white hover:text-[#D4AF37] text-lg uppercase tracking-widest font-semibold transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Serviços
              </Link>
              <Link
                href="/projetos"
                className="text-white hover:text-[#D4AF37] text-lg uppercase tracking-widest font-semibold transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Projetos
              </Link>
              <Link
                href="/contato"
                className="bg-[#D4AF37] text-black px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contactar
              </Link>
            </nav>
          </div>
        )}
      </header>

      <section className="pt-24 md:pt-32 pb-12 md:pb-20 relative overflow-hidden min-h-[60vh] md:min-h-[70vh] flex flex-col justify-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#D4AF37]/5 to-black"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-10 md:mb-16 animate-fade-in-up">
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] md:tracking-[0.4em] text-[9px] md:text-[10px] font-bold mb-4 md:mb-6 block">
              Entre em Contacto
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-serif mb-4 md:mb-6 px-2">
              Vamos Construir <br />
              <span className="italic text-[#D4AF37]">Juntos.</span>
            </h1>
            <p className="text-white/50 text-sm md:text-lg max-w-2xl mx-auto px-4">
              Transforme o seu projeto em realidade. Contacte-nos para orçamento sem compromisso.
            </p>
          </div>
        </div>

        <div className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <button
            onClick={() => {
              const contactSection = document.querySelector("section:nth-of-type(2)")
              contactSection?.scrollIntoView({ behavior: "smooth" })
            }}
            className="flex flex-col items-center gap-2 text-white/50 hover:text-[#D4AF37] transition-colors group cursor-pointer"
            aria-label="Scroll para baixo"
          >
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-semibold">Scroll</span>
            <svg
              className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-y-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-20">
            {/* Contact Info */}
            <div className="animate-fade-in-right order-2 lg:order-1">
              <h2 className="text-2xl md:text-4xl font-serif mb-8 md:mb-12 text-center lg:text-left">
                Informações de Contacto
              </h2>

              <div className="space-y-5 md:space-y-10">
                {/* Phone */}
                <div className="glass-panel p-5 md:p-8 rounded-2xl md:rounded-3xl border border-[#D4AF37]/20 bg-white/[0.02] backdrop-blur-[20px] hover:border-[#D4AF37]/50 transition-all">
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                      <svg
                        className="w-6 h-6 md:w-7 md:h-7 text-[#D4AF37]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold mb-2 md:mb-3">
                        Telefone
                      </h3>
                      {isMobile ? (
                        <a
                          href="tel:+351938575115"
                          className="text-white text-lg md:text-2xl font-light hover:text-[#D4AF37] transition-colors"
                        >
                          +351 938 575 115
                        </a>
                      ) : (
                        <span className="text-white text-lg md:text-2xl font-light">+351 938 575 115</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="glass-panel p-5 md:p-8 rounded-2xl md:rounded-3xl border border-[#D4AF37]/20 bg-white/[0.02] backdrop-blur-[20px] hover:border-[#D4AF37]/50 transition-all">
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                      <svg
                        className="w-6 h-6 md:w-7 md:h-7 text-[#D4AF37]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold mb-2 md:mb-3">
                        Email
                      </h3>
                      <span className="text-white text-base md:text-2xl font-light break-all">
                        geral@fielnetoedimande.pt
                      </span>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Rua+Coronel+Melo+Antuns+9+Massam%C3%A1+Portugal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel p-5 md:p-8 rounded-2xl md:rounded-3xl border border-[#D4AF37]/20 bg-white/[0.02] backdrop-blur-[20px] hover:border-[#D4AF37]/50 transition-all block cursor-pointer group"
                >
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0 group-hover:bg-[#D4AF37]/20 transition-colors">
                      <svg
                        className="w-6 h-6 md:w-7 md:h-7 text-[#D4AF37]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold mb-2 md:mb-3">
                        Localização
                      </h3>
                      <p className="text-white text-base md:text-xl font-light leading-relaxed group-hover:text-[#D4AF37] transition-colors">
                        Rua Coronel Melo Antuns 9
                        <br />
                        Massamá, Portugal
                      </p>
                      <span className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-widest mt-2 md:mt-3 inline-flex items-center gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                        Ver no Google Maps
                        <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </a>

                {/* Horário */}
                <div className="glass-panel p-5 md:p-8 rounded-2xl md:rounded-3xl border border-[#D4AF37]/20 bg-white/[0.02] backdrop-blur-[20px]">
                  <div className="flex items-start gap-4 md:gap-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center shrink-0">
                      <svg
                        className="w-6 h-6 md:w-7 md:h-7 text-[#D4AF37]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold mb-2 md:mb-3">
                        Horário
                      </h3>
                      <p className="text-white text-base md:text-xl font-light leading-relaxed">
                        Segunda a Sexta: 09:00 - 18:00
                        <br />
                        Sábado: 09:00 - 13:00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-fade-in-left order-1 lg:order-2">
              <div className="glass-panel p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] border border-[#D4AF37]/20 bg-white/[0.02] backdrop-blur-[20px]">
                <h2 className="text-2xl md:text-4xl font-serif mb-4 md:mb-8">Solicite um Orçamento</h2>
                <p className="text-white/50 text-sm md:text-base mb-6 md:mb-10">
                  Preencha o formulário e entraremos em contacto brevemente.
                </p>

                {submitStatus === "success" && (
                  <div className="mb-4 md:mb-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl md:rounded-2xl">
                    <p className="text-green-400 text-center text-sm md:text-base">
                      Pedido enviado com sucesso! Entraremos em contacto em breve.
                    </p>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="mb-4 md:mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl md:rounded-2xl">
                    <p className="text-red-400 text-center text-sm md:text-base">
                      Erro ao enviar pedido. Por favor, tente novamente.
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  <div>
                    <label className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold mb-2 md:mb-3 block">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-white text-sm md:text-base focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="Seu nome"
                    />
                  </div>

                  <div>
                    <label className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold mb-2 md:mb-3 block">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-white text-sm md:text-base focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div>
                    <label className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold mb-2 md:mb-3 block">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.telefone}
                      onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-white text-sm md:text-base focus:border-[#D4AF37] focus:outline-none transition-colors"
                      placeholder="+351 ..."
                    />
                  </div>

                  <div>
                    <label className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold mb-2 md:mb-3 block">
                      Mensagem
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.mensagem}
                      onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl px-4 md:px-6 py-3 md:py-4 text-white text-sm md:text-base focus:border-[#D4AF37] focus:outline-none transition-colors resize-none"
                      placeholder="Descreva o seu projeto..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#D4AF37] text-black px-6 md:px-8 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-[11px] hover:scale-105 transition-all shadow-[0_15px_30px_-10px_rgba(212,175,55,0.4)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isSubmitting ? "A Enviar..." : "Enviar Pedido"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black py-12 md:py-20 border-t-4 border-[#D4AF37]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <div className="mb-4 md:mb-6">
              <Image
                src="/images/logo-transparent.png"
                alt="Fiel Neto e Dimande"
                width={56}
                height={56}
                className="object-contain mx-auto"
              />
            </div>
            <p className="text-white/40 text-xs md:text-sm uppercase tracking-[0.3em] md:tracking-[0.5em] mb-6 md:mb-8">
              Portugal
            </p>
            <span className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-white/20">
              © 2026 FIEL NETO E DIMANDE · CONSTRUÇÕES E REMODELAÇÕES
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
