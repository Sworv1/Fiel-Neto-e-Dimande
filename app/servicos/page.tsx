"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

export default function ServicosPage() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      <header
        className={`fixed w-full z-50 py-3 md:py-4 transition-all duration-500 ${
          scrolled
            ? "bg-black/90 backdrop-blur-xl py-2 border-b border-white/5"
            : "bg-black/80 backdrop-blur-xl border-b border-white/5"
        }`}
      >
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
              className="nav-link text-white text-[10px] uppercase tracking-widest font-semibold transition-colors border-b border-[#D4AF37]"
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
              className="bg-white text-black px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-white transition-all duration-300"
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
                className="text-[#D4AF37] text-lg uppercase tracking-widest font-semibold"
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
                className="bg-[#D4AF37] text-black px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 mt-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contactar
              </Link>
            </nav>
          </div>
        )}
      </header>

      <section className="pt-24 md:pt-40 pb-16 md:pb-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-24 animate-fade-in-up">
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] md:tracking-[0.4em] text-[9px] md:text-[10px] font-bold mb-3 md:mb-6 block">
              Os Nossos Serviços
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-8xl font-serif mb-3 md:mb-6 px-2">
              Soluções <span className="italic text-[#D4AF37]">Completas</span>
            </h1>
            <p className="text-white/50 text-sm md:text-lg max-w-2xl mx-auto px-4">
              Oferecemos uma gama completa de serviços de construção e remodelação com qualidade premium.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-12 max-w-6xl mx-auto">
            {[
              {
                title: "Drywall",
                desc: "Instalação profissional de paredes em gesso cartonado para divisórias modernas e funcionais.",
                features: ["Divisórias interiores", "Tetos falsos", "Isolamento acústico", "Acabamento liso"],
                icon: (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                ),
              },
              {
                title: "Pintura",
                desc: "Serviços de pintura interior e exterior com acabamentos perfeitos e duradouros.",
                features: [
                  "Pintura interior",
                  "Pintura exterior",
                  "Preparação de superfícies",
                  "Acabamentos especiais",
                ],
                icon: (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                    />
                  </svg>
                ),
              },
              {
                title: "Papéis de Parede",
                desc: "Aplicação especializada de papéis de parede para dar personalidade aos seus espaços.",
                features: [
                  "Papéis decorativos",
                  "Papéis texturizados",
                  "Preparação de paredes",
                  "Aplicação profissional",
                ],
                icon: (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
                    />
                  </svg>
                ),
              },
              {
                title: "Pavimento Flutuante",
                desc: "Instalação de pavimentos flutuantes de alta qualidade com acabamento impecável.",
                features: ["Pavimento laminado", "Pavimento vinílico", "Preparação do piso", "Rodapés e acabamentos"],
                icon: (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                ),
              },
              {
                title: "Capoto",
                desc: "Sistema de isolamento térmico exterior (ETICS) para eficiência energética e conforto.",
                features: [
                  "Isolamento térmico",
                  "Eficiência energética",
                  "Proteção de fachadas",
                  "Acabamento exterior",
                ],
                icon: (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                ),
              },
              {
                title: "Crepe",
                desc: "Acabamentos em crepe para texturas elegantes e proteção de superfícies.",
                features: ["Textura decorativa", "Proteção de paredes", "Acabamento durável", "Várias opções de grão"],
                icon: (
                  <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                    />
                  </svg>
                ),
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="glass-panel p-6 md:p-12 rounded-2xl md:rounded-[2rem] border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-500 group bg-white/[0.02] backdrop-blur-[20px] animate-fade-in-up hover:scale-[1.02]"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="w-14 h-14 md:w-20 md:h-20 rounded-xl md:rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mb-5 md:mb-8 text-[#D4AF37] group-hover:bg-[#D4AF37]/20 transition-colors group-hover:scale-110 duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl md:text-3xl font-serif text-white mb-3 md:mb-6 group-hover:text-[#D4AF37] transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm md:text-base font-light leading-relaxed mb-5 md:mb-8">
                  {service.desc}
                </p>
                <ul className="space-y-2 md:space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 md:gap-3 text-white/40 text-xs md:text-sm">
                      <div className="w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-[#D4AF37]"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 md:mt-24 px-4">
            <Link
              href="/contato"
              className="inline-block bg-[#D4AF37] text-black px-8 md:px-12 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-[11px] hover:scale-105 transition-all shadow-[0_15px_30px_-10px_rgba(212,175,55,0.4)]"
            >
              Solicitar Orçamento
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-black py-12 md:py-20 border-t-4 border-[#D4AF37]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16 mb-10 md:mb-16">
            <div className="text-center sm:text-left">
              <div className="mb-4 md:mb-6 flex justify-center sm:justify-start">
                <Image
                  src="/images/logo-transparent.png"
                  alt="Fiel Neto e Dimande"
                  width={56}
                  height={56}
                  className="object-contain"
                />
              </div>
              <p className="text-white/40 text-xs md:text-sm uppercase tracking-[0.3em] md:tracking-[0.5em]">
                Portugal
              </p>
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold mb-6 md:mb-8">
                Navegação
              </h4>
              <ul className="space-y-3 md:space-y-4 text-sm text-white/50 font-light">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Início
                  </Link>
                </li>
                <li>
                  <Link href="/servicos" className="hover:text-white transition-colors">
                    Serviços
                  </Link>
                </li>
                <li>
                  <Link href="/projetos" className="hover:text-white transition-colors">
                    Projetos
                  </Link>
                </li>
                <li>
                  <Link href="/contato" className="hover:text-white transition-colors">
                    Contacto
                  </Link>
                </li>
              </ul>
            </div>
            <div className="text-center sm:text-left">
              <h4 className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] font-bold mb-6 md:mb-8">
                Contacto
              </h4>
              <p className="text-white/50 text-sm font-light leading-relaxed mb-3 md:mb-4">
                Rua Coronel Melo Antuns 9
                <br />
                Massamá, Portugal
              </p>
              <a
                href="tel:+351938575115"
                className="text-white/50 text-sm font-light hover:text-[#D4AF37] transition-colors block mb-2"
              >
                +351 938 575 115
              </a>
              <a
                href="mailto:geral@fielnetoedimande.pt"
                className="text-[#D4AF37] text-sm font-light hover:text-[#F1D38A] transition-colors"
              >
                geral@fielnetoedimande.pt
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
