"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

export default function Page() {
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

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
        <header
          className={`fixed w-full z-50 py-3 md:py-4 transition-all duration-500 ${
            scrolled ? "bg-black/90 backdrop-blur-xl py-2 border-b border-white/5" : ""
          }`}
        >
          <div className="container mx-auto px-4 md:px-6 lg:px-12 flex justify-between items-center">
            <a href="#inicio" className="flex items-center gap-2 group">
              <div className="relative w-9 h-9 md:w-12 md:h-12 flex items-center justify-center">
                <Image
                  src="/images/logo-transparent.png"
                  alt="Fiel Neto e Dimande"
                  width={48}
                  height={48}
                  className="object-contain transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </a>

            <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10">
              <button
                onClick={() => scrollToSection("sobre")}
                className="nav-link text-white/70 hover:text-white text-[10px] uppercase tracking-widest font-semibold transition-colors relative after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] after:transition-all after:duration-400 hover:after:w-full"
              >
                Sobre Nós
              </button>
              <Link
                href="/servicos"
                className="nav-link text-white/70 hover:text-white text-[10px] uppercase tracking-widest font-semibold transition-colors relative after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] after:transition-all after:duration-400 hover:after:w-full"
              >
                Serviços
              </Link>
              <Link
                href="/projetos"
                className="nav-link text-white/70 hover:text-white text-[10px] uppercase tracking-widest font-semibold transition-colors relative after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] after:transition-all after:duration-400 hover:after:w-full"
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
                <button
                  onClick={() => scrollToSection("sobre")}
                  className="text-white hover:text-[#D4AF37] text-lg uppercase tracking-widest font-semibold transition-colors"
                >
                  Sobre Nós
                </button>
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
                  className="bg-[#D4AF37] text-black px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 mt-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contactar
                </Link>
              </nav>
            </div>
          )}
        </header>

        <section id="inicio" className="min-h-screen relative flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/50 via-black/40 to-black animate-hero-breathe"></div>
            <Image
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop"
              alt="Background Luxo"
              fill
              className="object-cover scale-110"
              priority
            />
          </div>

          <div className="container mx-auto px-4 md:px-6 relative z-20 text-center pt-20 md:pt-0">
            <div className="animate-fade-in-up">
              <p className="text-[#D4AF37] uppercase tracking-[0.2em] md:tracking-[0.6em] text-[9px] md:text-xs mb-4 md:mb-8 font-light px-2">
                Construímos com Rigor
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-bold leading-tight mb-4 md:mb-8 px-2">
                Construções <br />
                <span className="gold-shimmer italic font-serif bg-gradient-to-r from-[#D4AF37] via-[#F1D38A] to-[#D4AF37] bg-[length:200%_auto] animate-[shimmer_4s_linear_infinite] bg-clip-text text-transparent">
                  e Remodelações.
                </span>
              </h1>
              <p className="text-white/60 max-w-xl mx-auto mb-8 md:mb-12 text-sm md:text-lg font-light leading-relaxed px-4">
                Transformamos espaços com perfeição técnica e atenção aos detalhes.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-6 justify-center items-center px-4">
                <Link
                  href="/projetos"
                  className="w-full sm:w-auto bg-[#D4AF37] text-black px-8 md:px-12 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-[11px] hover:scale-105 transition-all shadow-[0_15px_30px_-10px_rgba(212,175,55,0.4)]"
                >
                  Ver Projetos
                </Link>
                <button
                  onClick={() => scrollToSection("sobre")}
                  className="w-full sm:w-auto glass-panel px-8 md:px-12 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-[11px] border border-white/10 hover:border-[#D4AF37]/50 transition-all bg-white/[0.03] backdrop-blur-[20px] hover:scale-105"
                >
                  Sobre Nós
                </button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-4 animate-fade-in-up hidden md:flex">
            <div className="w-[1px] h-16 bg-gradient-to-b from-[#D4AF37] to-transparent animate-bounce"></div>
          </div>
        </section>

        <section id="sobre" className="py-16 md:py-32 lg:py-48 relative">
          <div className="container mx-auto px-4 md:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-center">
              <div className="relative animate-fade-in-right order-2 lg:order-1">
                <div className="aspect-[4/5] rounded-2xl md:rounded-[2rem] overflow-hidden border-glow relative border border-[#D4AF37]/20">
                  <Image
                    src="/images/modern-styled-small-entryway.jpg"
                    alt="Construção e Remodelação"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 md:-bottom-10 md:-right-10 glass-panel p-4 md:p-8 rounded-2xl md:rounded-3xl bg-white/[0.03] backdrop-blur-[20px] border border-[#D4AF37]/20 animate-zoom-in">
                  <span className="text-2xl md:text-4xl font-serif text-[#D4AF37] block mb-1 md:mb-2">2+</span>
                  <span className="text-[8px] md:text-[10px] uppercase tracking-widest font-bold text-white/60">
                    Anos de Excelência
                  </span>
                </div>
              </div>

              <div className="animate-fade-in-left order-1 lg:order-2">
                <span className="text-[#D4AF37] uppercase tracking-[0.2em] md:tracking-[0.4em] text-[9px] md:text-[10px] font-bold mb-4 md:mb-6 block">
                  Fiel Neto e Dimande
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-serif mb-6 md:mb-10 leading-tight">
                  Construções e Remodelações <br className="hidden md:block" /> com{" "}
                  <span className="italic text-[#D4AF37]">Excelência.</span>
                </h2>
                <p className="text-white/50 text-sm md:text-xl font-light leading-relaxed mb-8 md:mb-12">
                  Somos especialistas em transformar espaços através de construções de alta qualidade e remodelações
                  completas. Cada projeto é executado com rigor técnico e atenção aos mínimos detalhes.
                </p>

                <div className="space-y-5 md:space-y-8">
                  <div className="flex gap-4 md:gap-6 items-start group">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl glass-panel border border-[#D4AF37]/20 flex items-center justify-center shrink-0 group-hover:border-[#D4AF37] transition-colors bg-white/[0.03] backdrop-blur-[20px]">
                      <svg
                        className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-xs md:text-sm uppercase tracking-widest mb-1 md:mb-2">
                        Qualidade Garantida
                      </h4>
                      <p className="text-white/40 text-xs md:text-sm">
                        Materiais de primeira linha e técnicas avançadas de construção.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 md:gap-6 items-start group">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl glass-panel border border-[#D4AF37]/20 flex items-center justify-center shrink-0 group-hover:border-[#D4AF37] transition-colors bg-white/[0.03] backdrop-blur-[20px]">
                      <svg
                        className="w-5 h-5 md:w-6 md:h-6 text-[#D4AF37]"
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
                      <h4 className="text-white font-bold text-xs md:text-sm uppercase tracking-widest mb-1 md:mb-2">
                        Prazos Cumpridos
                      </h4>
                      <p className="text-white/40 text-xs md:text-sm">
                        Planeamento rigoroso e execução pontual de todos os projetos.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="noticias" className="py-16 md:py-32 bg-black/20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-10 md:mb-24 animate-fade-in-up">
              <span className="text-[#D4AF37] uppercase tracking-[0.2em] md:tracking-[0.4em] text-[9px] md:text-[10px] font-bold mb-3 md:mb-6 block">
                Novidades
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-serif mb-3 md:mb-6 px-2">
                Notícias dos <span className="italic text-[#D4AF37]">Nossos Trabalhos</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  date: "15 Jan 2026",
                  title: "Novo Projeto Residencial em Lisboa",
                  desc: "Iniciamos uma remodelação completa de um apartamento de luxo no centro de Lisboa.",
                  image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800&auto=format&fit=crop",
                },
                {
                  date: "10 Jan 2026",
                  title: "Conclusão de Escritório Comercial",
                  desc: "Concluímos com sucesso a remodelação de um espaço comercial com 500m².",
                  image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
                },
                {
                  date: "05 Jan 2026",
                  title: "Expansão da Nossa Equipa",
                  desc: "Reforçamos a equipa com novos profissionais especializados.",
                  image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop",
                },
              ].map((news, idx) => (
                <div
                  key={idx}
                  className="glass-panel rounded-2xl md:rounded-[2rem] overflow-hidden border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-500 group bg-white/[0.02] backdrop-blur-[20px] animate-fade-in-up hover:scale-[1.02]"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={news.image || "/placeholder.svg"}
                      alt={news.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5 md:p-8">
                    <span className="text-[#D4AF37] text-[9px] md:text-[10px] uppercase tracking-widest font-bold mb-2 md:mb-4 block">
                      {news.date}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif text-white mb-2 md:mb-4 group-hover:text-[#D4AF37] transition-colors">
                      {news.title}
                    </h3>
                    <p className="text-white/50 text-sm font-light leading-relaxed">{news.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="py-16 md:py-32 bg-black/40">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-10 md:mb-24 animate-fade-in-up">
              <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-serif mb-3 md:mb-6 px-2">
                Obras <span className="italic text-[#D4AF37]">Mestras</span>
              </h2>
              <p className="text-white/40 text-xs md:text-sm uppercase tracking-[0.3em] md:tracking-[0.5em]">
                Portugal
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
              {[
                {
                  title: "Apartamento Moderno",
                  location: "Lisboa",
                  desc: "Propriedade de luxo com acabamentos premium.",
                  img: "/images/apartamento-moderno.jpg",
                },
                {
                  title: "Moradia de Prestígio",
                  location: "Porto",
                  desc: "Casa elegante com jardim e piscina.",
                  img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
                },
                {
                  title: "Penthouse de Luxo",
                  location: "Cascais",
                  desc: "Cobertura exclusiva com vista mar.",
                  img: "/images/penthouse-luxo.jpg",
                },
              ].map((project, idx) => (
                <div
                  key={idx}
                  className="project-card relative group aspect-[3/4] rounded-2xl md:rounded-[2.5rem] overflow-hidden border border-[#D4AF37]/20 animate-fade-in-up hover:scale-[1.02] transition-all duration-500"
                  style={{ animationDelay: `${idx * 0.2}s` }}
                >
                  <Image
                    src={project.img || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-10">
                    <div className="mb-3 md:mb-4">
                      <span className="text-[#D4AF37] text-[8px] md:text-[10px] uppercase tracking-widest font-bold">
                        {project.location}
                      </span>
                    </div>
                    <h3 className="text-xl md:text-3xl font-serif text-white mb-2 md:mb-3">{project.title}</h3>
                    <p className="text-white/50 text-xs md:text-sm font-light">{project.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-10 md:mt-16">
              <Link
                href="/projetos"
                className="inline-block bg-[#D4AF37] text-black px-8 md:px-12 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-[11px] hover:scale-105 transition-all shadow-[0_15px_30px_-10px_rgba(212,175,55,0.4)]"
              >
                Ver Todos os Projetos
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
            <div className="text-center border-t border-white/5 pt-8 md:pt-12">
              <span className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-white/20">
                © 2026 FIEL NETO E DIMANDE · CONSTRUÇÕES E REMODELAÇÕES
              </span>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
