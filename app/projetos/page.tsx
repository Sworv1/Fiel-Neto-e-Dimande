"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"

export default function ProjetosPage() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const projects = [
    {
      id: 1,
      title: "Escritório Comercial",
      category: "Drywall & Pintura",
      location: "Lisboa, Portugal",
      description:
        "Projeto completo de remodelação com tetos falsos em drywall, pintura e acabamentos de alta qualidade",
      images: [
        "/images/projects/14.jpeg",
        "/images/projects/16.jpeg",
        "/images/projects/interior-renovation.jpeg",
        "/images/projects/11.jpeg",
        "/images/projects/10.jpeg",
        "/images/projects/13.jpeg",
        "/images/projects/12.jpeg",
        "/images/projects/15.jpeg",
        "/images/projects/commercial-space.jpeg",
      ],
    },
    {
      id: 2,
      title: "Remodelação Residencial",
      category: "Pavimento Flutuante & Pintura",
      location: "Massamá, Portugal",
      description: "Instalação de pavimento flutuante e pintura completa de apartamento",
      images: [
        "/modern-apartment-flooring-installation.jpg",
        "/painted-living-room-white-walls.jpg",
        "/laminate-flooring-bedroom.jpg",
      ],
    },
  ]

  const displayProjects = selectedProject !== null ? [projects.find((p) => p.id === selectedProject)!] : projects

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [selectedProject])

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      <header className="fixed w-full z-50 bg-black/90 backdrop-blur-xl py-3 md:py-4 border-b border-white/5">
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

          <div className="hidden lg:flex items-center gap-4">
            {selectedProject !== null && (
              <button
                onClick={() => setSelectedProject(null)}
                className="bg-[#D4AF37] text-black px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 hover:scale-105"
              >
                Todos os Projetos
              </button>
            )}
            <Link
              href="/"
              className="bg-white text-black px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-white transition-all duration-300 hover:scale-105"
            >
              Voltar
            </Link>
          </div>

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
                className="text-[#D4AF37] text-lg uppercase tracking-widest font-semibold"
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
              {selectedProject !== null && (
                <button
                  onClick={() => {
                    setSelectedProject(null)
                    setMobileMenuOpen(false)
                  }}
                  className="border border-[#D4AF37] text-[#D4AF37] px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300"
                >
                  Todos os Projetos
                </button>
              )}
            </nav>
          </div>
        )}
      </header>

      <section className="pt-20 md:pt-32 pb-12 md:pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-20">
            <span className="text-[#D4AF37] uppercase tracking-[0.2em] md:tracking-[0.4em] text-[9px] md:text-[10px] font-bold mb-3 md:mb-6 block">
              {selectedProject !== null ? "Projeto Realizado" : "Portfólio"}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-serif mb-3 md:mb-6 px-2">
              {selectedProject !== null ? (
                <>
                  {displayProjects[0].title}{" "}
                  <span className="italic text-[#D4AF37]">{displayProjects[0].category.split(" ")[0]}</span>
                </>
              ) : (
                <>
                  Nossos <span className="italic text-[#D4AF37]">Projetos</span>
                </>
              )}
            </h1>
            <p className="text-white/50 text-sm md:text-lg max-w-2xl mx-auto px-4">
              {selectedProject !== null
                ? displayProjects[0].description
                : "Explore nossa galeria de projetos realizados com excelência e dedicação"}
            </p>
          </div>

          {selectedProject !== null && (
            <div className="lg:hidden text-center mb-6">
              <button
                onClick={() => setSelectedProject(null)}
                className="bg-[#D4AF37] text-black px-6 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all"
              >
                Todos os Projetos
              </button>
            </div>
          )}

          {selectedProject !== null ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {displayProjects[0].images.map((image, idx) => (
                <div
                  key={idx}
                  className="group relative aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-500 cursor-pointer hover:scale-[1.02]"
                  onClick={() => setSelectedImage(image)}
                >
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`Foto ${idx + 1} do projeto`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
                  <div className="absolute inset-0 p-4 md:p-6 flex flex-col justify-end">
                    <span className="text-[#D4AF37] text-[8px] md:text-[10px] uppercase font-bold tracking-widest mb-1 md:mb-2">
                      Foto {idx + 1}
                    </span>
                    <h3 className="text-base md:text-xl font-serif text-white">{displayProjects[0].title}</h3>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
              {projects.map((project) => (
                <div key={project.id} className="group cursor-pointer" onClick={() => setSelectedProject(project.id)}>
                  <div className="relative aspect-[16/10] rounded-xl md:rounded-2xl overflow-hidden border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-500 mb-4 md:mb-6 hover:scale-[1.02]">
                    <Image
                      src={project.images[0] || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
                    <div className="absolute inset-0 p-5 md:p-8 flex flex-col justify-end">
                      <span className="text-[#D4AF37] text-[8px] md:text-[10px] uppercase font-bold tracking-widest mb-2 md:mb-3">
                        {project.category}
                      </span>
                      <h3 className="text-xl md:text-3xl font-serif text-white mb-1 md:mb-2">{project.title}</h3>
                      <p className="text-white/70 text-xs md:text-sm mb-2 md:mb-4">{project.location}</p>
                      <div className="flex items-center gap-2 text-[#D4AF37] text-xs md:text-sm font-bold uppercase tracking-wider">
                        Ver Projeto
                        <svg
                          className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-2 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center px-1 md:px-2">
                    <span className="text-white/50 text-xs md:text-sm">{project.images.length} Fotos</span>
                    <span className="text-[#D4AF37] text-xs md:text-sm font-bold">{project.category}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/98 z-[100] flex items-center justify-center p-2 md:p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-3 right-3 md:top-6 md:right-6 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-white bg-black/70 rounded-full text-3xl md:text-4xl font-light cursor-pointer hover:scale-110 hover:bg-[#D4AF37] hover:text-black transition-all duration-300 z-[101]"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedImage(null)
            }}
          >
            ×
          </button>
          <div className="relative w-full h-full max-w-6xl max-h-[85vh]" onClick={(e) => e.stopPropagation()}>
            <Image src={selectedImage || "/placeholder.svg"} alt="Projeto ampliado" fill className="object-contain" />
          </div>
        </div>
      )}

      <footer className="bg-black py-8 md:py-12 border-t-4 border-[#D4AF37]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="mb-3 md:mb-6">
            <Image
              src="/images/logo-transparent.png"
              alt="Fiel Neto e Dimande"
              width={48}
              height={48}
              className="mx-auto object-contain"
            />
          </div>
          <p className="text-white/50 text-xs md:text-sm">© 2026 Fiel Neto e Dimande. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
