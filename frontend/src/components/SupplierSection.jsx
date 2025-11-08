import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { BookOpen, ShoppingCart, TrendingUp, Download, CheckCircle } from 'lucide-react';
import { supplierFeatures } from '../data/mock';
import { toast } from 'sonner';

const iconMap = {
  'book-open': BookOpen,
  'shopping-cart': ShoppingCart,
  'trending-up': TrendingUp
};

export const SupplierSection = () => {
  const handleDownload = () => {
    toast.success('Preparando descarga de VERSO Proveedores...');
  };

  return (
    <section id="proveedores" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-black to-slate-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left content - Feature cards */}
          <div className="space-y-6 order-2 lg:order-1">
            {supplierFeatures.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <Card 
                  key={feature.id}
                  className="bg-white/5 backdrop-blur-sm border-purple-500/20 p-6 hover:border-purple-500/40 transition-all duration-300 hover:transform hover:-translate-x-2 group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300 flex-shrink-0">
                      <Icon className="text-purple-400 group-hover:text-purple-300 transition-colors" size={24} />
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

          {/* Right content */}
          <div className="order-1 lg:order-2">
            <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 mb-6">
              <span className="text-purple-300 text-sm font-medium">PARA PROVEEDORES DE REPUESTOS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Conecta con miles de
              <br />
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                talleres en toda la región
              </span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              VERSO Proveedores te conecta directamente con talleres activos que necesitan tus productos. 
              Automatiza pedidos, gestiona inventario y aumenta tus ventas con nuestra plataforma.
            </p>

            {/* Features list */}
            <div className="space-y-4 mb-10">
              {['Catálogo digital actualizable', 'Procesamiento automático de pedidos', 'Analytics de ventas en tiempo real', 'Integración con sistemas ERP'].map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <Button 
              onClick={handleDownload}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300"
            >
              <Download className="mr-2" size={20} />
              Descargar App Proveedores
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};