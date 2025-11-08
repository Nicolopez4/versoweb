import React from 'react';
import { Card } from './ui/card';
import { Package, Users, Cloud, Clipboard } from 'lucide-react';
import { features } from '../data/mock';

const iconMap = {
  package: Package,
  users: Users,
  cloud: Cloud,
  clipboard: Clipboard
};

export const FeaturesSection = () => {
  return (
    <section id="productos" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-black to-slate-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 mb-6">
            <span className="text-purple-300 text-sm font-medium">POTENCIA TU NEGOCIO</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Tecnología que impulsa
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              tu crecimiento
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            VERSO optimiza la gestión de tu negocio automotriz con herramientas digitales que mejoran la logística, 
            la calidad del servicio y la comunicación con clientes y proveedores. Conéctate al futuro 
            de la industria automotriz de forma eficiente y sencilla.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <Card 
                key={feature.id}
                className="bg-white/5 backdrop-blur-sm border-purple-500/20 p-8 hover:border-purple-500/40 transition-all duration-300 hover:transform hover:scale-105 group"
              >
                <div className="mb-6 relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300">
                    <Icon className="text-purple-400 group-hover:text-purple-300 transition-colors" size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};