import { useState } from 'react';
import { Menu, X } from 'lucide-react';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navbarStyle = {
    fontFamily: "MinhaFonte"
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full bg-[#B11313] shadow-sm fixed top-0 left-0 z-50" style={navbarStyle}>
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Nome */}
        <h1 className="text-lg sm:text-xl text-white">
          Gabriel Oliveira
        </h1>

        {/* Botão Menu Mobile - Visível apenas no mobile */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-white p-2 hover:bg-[#8f0f0f] rounded-lg transition"
          aria-label="Menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Links Desktop - Oculto no mobile */}
        <ul className="hidden md:flex gap-8 text-white font-medium">
          <li>
            <a href="#about" className="hover:text-blue-600 transition">
              Sobre
            </a>
          </li>
          <li>
            <a href="#projectCard" className="hover:text-blue-600 transition">
              Projetos
            </a>
          </li>
          <li>
            <a href="#contato" className="hover:text-blue-600 transition">
              Contato
            </a>
          </li>
        </ul>
      </nav>

      {/* Menu Mobile - Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col bg-[#8f0f0f] text-white font-medium">
          <li>
            <a
              href="#about"
              onClick={closeMenu}
              className="block px-6 py-3 hover:bg-[#7a0d0d] transition"
            >
              Sobre
            </a>
          </li>
          <li>
            <a
              href="#projects"
              onClick={closeMenu}
              className="block px-6 py-3 hover:bg-[#7a0d0d] transition"
            >
              Projetos
            </a>
          </li>
          <li>
            <a
              href="#contact"
              onClick={closeMenu}
              className="block px-6 py-3 hover:bg-[#7a0d0d] transition"
            >
              Contato
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;