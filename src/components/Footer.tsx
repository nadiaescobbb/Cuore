import { navItems } from '../data/nav';

export function Footer() {
  return (
    <footer className="bg-[#F7F7F6] text-[#111111] py-10 px-5 md:px-12 lg:px-20 border-t border-[#E8E8E6]">
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 w-full text-center md:text-left">
        
        {/* Left: Brand logo */}
        <div className="flex items-center gap-2">
          <a href="#" aria-label="Ir al inicio" className="focus-visible:outline-accent flex items-center gap-2">
            <span className="font-heading text-2xl font-normal text-[#9A0602] tracking-tight">
              Cuore
            </span>
          </a>
        </div>

        {/* Center: Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-2 text-xs text-[#666663] font-body">
          <p>© 2026 Joyería y Relojería Cuore — Río Grande, Tierra del Fuego</p>
          <span className="hidden sm:inline text-[#E8E8E6]">|</span>
          <p>
            Desarrollado por <a href="https://heytrama.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#9A0602] font-semibold transition-colors duration-150">heytrama</a>
          </p>
        </div>

        {/* Right: Navigation links */}
        <nav className="flex flex-wrap gap-5 lg:gap-7 justify-center md:justify-end" aria-label="Navegación del pie de página">
          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="font-body text-tag font-medium text-[#333330] hover:text-[#9A0602] uppercase tracking-[0.16em] transition-colors duration-150 ease-linear focus-visible:outline-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

      </div>
    </footer>
  );
}
