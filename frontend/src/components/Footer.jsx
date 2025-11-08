import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contacto" className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-slate-900 to-slate-900"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Logo and description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <img 
                src="https://customer-assets.emergentagent.com/job_verso-autoreports/artifacts/8e35uk7b_1.svg" 
                alt="VERSO" 
                className="h-10 w-auto"
              />
              <span className="text-gray-400 text-sm font-light tracking-wider">SOFTECH</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Conectando el futuro del sector automotriz con soluciones digitales innovadoras 
              para talleres, proveedores y toda la industria.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                <button 
                  key={index}
                  className="w-10 h-10 rounded-full bg-white/5 border border-purple-500/20 flex items-center justify-center hover:bg-purple-500/10 hover:border-purple-500/40 transition-all duration-300"
                >
                  <Icon className="text-gray-400 hover:text-purple-400 transition-colors" size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              {[
                { name: 'Productos', href: '#productos' },
                { name: 'Nosotros', href: '#nosotros' },
                { name: 'FAQ', href: '#faq' },
                { name: 'Reportes', href: '#reportes' }
              ].map((link) => (
                <li key={link.name}>
                  <button 
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-white font-bold mb-4">Contacto</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <Mail className="text-purple-400 mt-1 flex-shrink-0" size={18} />
                <span className="text-gray-400 text-sm">contacto@versosoftech.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="text-purple-400 mt-1 flex-shrink-0" size={18} />
                <span className="text-gray-400 text-sm">+57 300 123 4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="text-purple-400 mt-1 flex-shrink-0" size={18} />
                <span className="text-gray-400 text-sm">Bogotá, Colombia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-purple-500/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} VERSO SOFTECH. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6">
              <button className="text-gray-400 hover:text-purple-400 text-sm transition-colors">
                Política de Privacidad
              </button>
              <button className="text-gray-400 hover:text-purple-400 text-sm transition-colors">
                Términos de Servicio
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};