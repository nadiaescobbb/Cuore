import { useState, useEffect } from 'react';
import { cuoreNavCategories } from '../data/nav';
import { getWaLink } from '../constants/wa';
import { Search, ChevronDown, MessageCircle, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <>
      <header className="sticky top-0 left-0 right-0 z-40 w-full bg-[#FEFEFE] border-b border-[#E8E8E6] shadow-sm">
        
        {/* TOP TIER: Search (Left) | Centered Logo | Actions (Right) */}
        <div className="max-w-[1440px] mx-auto px-6 md:px-14 lg:px-20 h-22 md:h-26 lg:h-28 flex items-center justify-between relative border-b border-neutral-100/80">
          
          {/* Mobile Hamburger Toggle Button (Left on Mobile) */}
          <button
            className="lg:hidden flex items-center justify-center p-2.5 text-[#111111] focus-visible:outline-[#9A0602] rounded-md transition-transform active:scale-95"
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setIsOpen(!isOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between pointer-events-none">
              <span className={`block w-6 h-0.5 bg-[#111111] transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-[#111111] transition-opacity duration-200 ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-[#111111] transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
            </div>
          </button>

          {/* Left: Search Trigger (Desktop) */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="flex items-center gap-2 text-[#111111] hover:text-[#9A0602] font-body text-[12px] uppercase tracking-[0.22em] font-medium transition-colors py-2 px-1"
              aria-label="Abrir buscador"
            >
              <Search className="w-4 h-4 text-[#111111]" />
              <span>BUSCAR</span>
            </button>
          </div>

          {/* Center: Brand Logo (Enlarged +25-30% for unmistakable heart presence) */}
          <a 
            href="#" 
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 focus-visible:outline-[#9A0602] p-1 inline-flex items-center justify-center transition-transform hover:scale-105 active:scale-95" 
            aria-label="Ir al inicio de Cuore Joyería"
          >
            <img
              src="/cuorelogorojoo.png"
              alt="Logo de Cuore joyería y relojería"
              className="h-[68px] sm:h-[78px] md:h-[90px] lg:h-[102px] xl:h-[108px] w-auto object-contain py-1"
            />
          </a>

          {/* Right: Actions (COMPRAMOS ORO + CONSULTAR Button) */}
          <div className="flex items-center gap-5 sm:gap-7 ml-auto lg:ml-0">
            <a
              href={getWaLink("Hola Cuore, quería consultar por la compra de oro")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:inline-block font-body text-[11px] uppercase tracking-[0.2em] font-semibold text-amber-800 hover:text-[#9A0602] transition-colors py-1"
            >
              Compramos Oro
            </a>

            <a
              href={getWaLink("Hola Cuore, quería hacer una consulta")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 bg-[#9A0602] hover:bg-[#7E0502] text-[#FEFEFE] font-body text-[11px] font-semibold tracking-[0.2em] uppercase rounded-full transition-all duration-150 ease-out shadow-sm hover:scale-[1.02] active:scale-95 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Consultar</span>
            </a>
          </div>

        </div>

        {/* BOTTOM TIER: Centered Category Bar with Enhanced Legibility and Breathing Room */}
        <nav className="hidden lg:flex items-center justify-center gap-7 xl:gap-10 py-4 sm:py-5 bg-[#FEFEFE] text-[#111111] font-body text-[13.5px] xl:text-[14px] uppercase tracking-[0.16em]">
          {cuoreNavCategories.map((item) => (
            <div key={item.label} className="relative group py-1">
              <a
                href={item.href}
                className="flex items-center gap-2 font-medium hover:text-[#9A0602] transition-colors py-1.5 px-1 focus-visible:outline-[#9A0602]"
              >
                <span>{item.label}</span>
                {item.hasDropdown && (
                  <ChevronDown className="w-4 h-4 text-neutral-400 group-hover:text-[#9A0602] transition-transform duration-300 group-hover:rotate-180" />
                )}
              </a>

              {/* Dropdown Menu */}
              {item.hasDropdown && item.dropdownItems && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                  <div className="bg-[#FEFEFE] border border-neutral-200 shadow-xl rounded-md py-3 min-w-[230px] flex flex-col gap-0.5">
                    {item.dropdownItems.map((subItem) => (
                      <a
                        key={subItem.label}
                        href={subItem.href}
                        className="px-5 py-2.5 text-[12px] tracking-[0.14em] text-neutral-700 hover:text-[#9A0602] hover:bg-neutral-50 transition-colors uppercase font-medium"
                      >
                        {subItem.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* SEARCH BAR OVERLAY DRAWER */}
        {isSearchOpen && (
          <div className="bg-[#FEFEFE] border-t border-b border-neutral-200 px-6 py-4 animate-fade-down">
            <div className="max-w-2xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-neutral-400" />
              <input
                type="text"
                placeholder="Buscar joyas, alianzas, Casio, taller..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full font-body text-body text-[#111111] placeholder:text-neutral-400 bg-transparent focus:outline-none py-1"
                autoFocus
              />
              <button
                onClick={() => setIsSearchOpen(false)}
                aria-label="Cerrar buscador"
                className="p-1 text-neutral-500 hover:text-[#111111]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

      </header>

      {/* MOBILE MENU OVERLAY DRAWER */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-[#FEFEFE] flex flex-col justify-between h-screen w-screen px-6 py-8 overflow-y-auto animate-fade-up">
          
          <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
            <img src="/cuorelogorojoo.png" alt="Logo Cuore" className="h-16 w-auto object-contain" />
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-[#111111] rounded-full active:scale-95"
              aria-label="Cerrar menú"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto" aria-label="Navegación móvil">
            {cuoreNavCategories.map((item) => (
              <div key={item.label} className="flex flex-col border-b border-neutral-100 pb-3">
                <a
                  href={item.href}
                  className="text-lg font-heading font-medium text-[#111111] hover:text-[#9A0602] tracking-wide flex items-center justify-between"
                  onClick={() => setIsOpen(false)}
                >
                  <span>{item.label}</span>
                </a>
                {item.hasDropdown && item.dropdownItems && (
                  <div className="flex flex-col gap-2 mt-2 pl-3 border-l-2 border-[#9A0602]/20">
                    {item.dropdownItems.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        className="text-subtle font-body text-neutral-600 hover:text-[#9A0602] py-1"
                        onClick={() => setIsOpen(false)}
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex flex-col gap-3 pt-4 border-t border-neutral-100 text-center">
            <a
              href={getWaLink("Hola Cuore, quería consultar desde el menú móvil")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-[#9A0602] text-white font-body text-tag font-semibold tracking-widest uppercase rounded-full text-center shadow-md active:scale-95"
              onClick={() => setIsOpen(false)}
            >
              Consultar por WhatsApp
            </a>
          </div>

        </div>
      )}
    </>
  );
}
