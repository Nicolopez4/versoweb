import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSolutionsMenu, setShowSolutionsMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const solutions = [
    { name: 'App Talleres Mecánicos', path: '/talleres', description: 'Gestión integral para tu taller' },
    { name: 'App Proveedores', path: '/proveedores', description: 'Conecta con miles de talleres' },
    { name: 'App Propietarios', path: '/propietarios', description: 'Gestiona tu vehículo fácilmente' },
    { name: 'Plataforma Web', path: '/plataforma', description: 'Acceso desde cualquier lugar' }
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-black/60 backdrop-blur-xl border-b border-purple-500/20 shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center hover:opacity-80 transition-opacity">
            <img 
              src="https://customer-assets.emergentagent.com/job_verso-autoreports/artifacts/b11ds7pz_3.png" 
              alt="VERSO" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/reportes"
              className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200"
            >
              INFORME VEHICULAR
            </Link>
            
            {/* Solutions Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setShowSolutionsMenu(true)}
              onMouseLeave={() => setShowSolutionsMenu(false)}
            >
              <button className="flex items-center space-x-1 text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200">
                <span>SOLUCIONES</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${showSolutionsMenu ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown Menu */}
              {showSolutionsMenu && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-slate-900/95 backdrop-blur-xl border border-purple-500/30 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="p-2">
                    {solutions.map((solution, index) => (
                      <Link
                        key={index}
                        to={solution.path}
                        className="block p-4 rounded-xl hover:bg-purple-500/10 transition-colors duration-200 group"
                      >
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 mt-2 rounded-full bg-gradient-to-r from-purple-400 to-pink-400 group-hover:scale-150 transition-transform duration-200"></div>
                          <div className="flex-1">
                            <div className="text-white font-semibold mb-1 group-hover:text-purple-400 transition-colors">
                              {solution.name}
                            </div>
                            <div className="text-gray-400 text-sm">
                              {solution.description}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/nosotros"
              className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200"
            >
              NOSOTROS
            </Link>
            
            <Link
              to="/faq"
              className="text-gray-300 hover:text-white text-sm font-medium transition-colors duration-200"
            >
              FAQ
            </Link>
            
            <Button 
              onClick={() => navigate('/contacto')}
              variant="outline" 
              className="border-purple-500 text-purple-400 hover:bg-purple-500/10 px-6 transition-all duration-300"
            >
              CONTÁCTANOS
            </Button>
            <Button 
              onClick={() => navigate('/plataforma')}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50"
            >
              INGRESAR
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
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-purple-500/20 shadow-lg">
          <div className="px-4 py-6 space-y-4">
            <Link
              to="/reportes"
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-300 hover:text-white text-sm font-medium py-2"
            >
              INFORME VEHICULAR
            </Link>
            
            <div className="border-t border-purple-500/20 pt-4">
              <div className="text-purple-400 text-xs font-semibold mb-3">SOLUCIONES</div>
              {solutions.map((solution, index) => (
                <Link
                  key={index}
                  to={solution.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-gray-300 hover:text-white text-sm py-2 pl-4"
                >
                  {solution.name}
                </Link>
              ))}
            </div>
            
            <Link
              to="/nosotros"
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-300 hover:text-white text-sm font-medium py-2"
            >
              NOSOTROS
            </Link>
            
            <Link
              to="/faq"
              onClick={() => setIsMenuOpen(false)}
              className="block text-gray-300 hover:text-white text-sm font-medium py-2"
            >
              FAQ
            </Link>
            
            <Button 
              onClick={() => {
                setIsMenuOpen(false);
                navigate('/contacto');
              }}
              variant="outline" 
              className="w-full border-purple-500 text-purple-400 hover:bg-purple-500/10"
            >
              CONTÁCTANOS
            </Button>
            <Button 
              onClick={() => {
                setIsMenuOpen(false);
                navigate('/plataforma');
              }}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg shadow-cyan-500/30"
            >
              INGRESAR
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};