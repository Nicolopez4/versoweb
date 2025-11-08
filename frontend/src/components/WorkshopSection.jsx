import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Activity, Calendar, Heart, Download, CheckCircle } from 'lucide-react';
import { workshopFeatures } from '../data/mock';
import { toast } from 'sonner';

const iconMap = {
  activity: Activity,
  calendar: Calendar,
  heart: Heart
};

export const WorkshopSection = () => {
  const handleDownload = () => {
    toast.success('Preparando descarga de VERSO Talleres...');
  };

  return (
    <section id="talleres" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-purple-900/10 to-slate-900"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
              <span className="text-cyan-300 text-sm font-medium">PARA TALLERES MECÁNICOS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Transforma tu taller en
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                una operación digital
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              VERSO Talleres es la solución integral que necesitas para modernizar tu negocio. 
              Gestiona citas, clientes, inventario y diagnósticos desde una sola plataforma potente e intuitiva.
            </p>

            {/* Features list */}
            <div className="space-y-4 mb-10">
              {['Diagnóstico digital avanzado', 'Gestión de citas inteligente', 'CRM automotriz integrado', 'Reportes y analytics en tiempo real'].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="text-cyan-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <Button 
              onClick={handleDownload}
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300"
            >
              <Download className="mr-2" size={20} />
              Descargar App Talleres
            </Button>
          </div>

          {/* Right content - Feature cards */}
          <div className="space-y-6">
            {workshopFeatures.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <Card 
                  key={feature.id}
                  className="bg-white/5 backdrop-blur-sm border-cyan-500/20 p-6 hover:border-cyan-500/40 transition-all duration-300 hover:transform hover:translate-x-2 group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center group-hover:from-cyan-500/30 group-hover:to-blue-500/30 transition-all duration-300 flex-shrink-0">
                      <Icon className="text-cyan-400 group-hover:text-cyan-300 transition-colors" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};