import React, { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { navigationLinks } from '../data/mock';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/60 backdrop-blur-xl border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img 
              src="https://customer-assets.emergentagent.com/job_verso-autoreports/artifacts/8e35uk7b_1.svg" 
              alt="VERSO" 
              className="h-10 w-auto"
            />
            <span className="text-gray-400 text-sm font-light tracking-wider">SOFTECH</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection('#descargar')}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 transition-all duration-300"
            >
              DESCARGA LA APP
            </Button>
            <Button 
              onClick={() => scrollToSection('#contacto')}
              variant="outline" 
              className="border-purple-500 text-purple-400 hover:bg-purple-500/10 px-6 transition-all duration-300"
            >
              ESCRÍBENOS
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-purple-500/20">
          <div className="px-4 py-6 space-y-4">
            {navigationLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="block w-full text-left text-gray-300 hover:text-white text-sm font-medium py-2"
              >
                {link.name}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection('#descargar')}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
            >
              DESCARGA LA APP
            </Button>
            <Button 
              onClick={() => scrollToSection('#contacto')}
              variant="outline" 
              className="w-full border-purple-500 text-purple-400 hover:bg-purple-500/10"
            >
              ESCRÍBENOS
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};