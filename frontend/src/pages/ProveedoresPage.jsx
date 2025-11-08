import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { BookOpen, ShoppingCart, TrendingUp, Download, CheckCircle, Package, DollarSign, Globe } from 'lucide-react';
import { toast } from 'sonner';

export const ProveedoresPage = () => {
  const handleDownload = () => {
    toast.success('Preparando descarga de VERSO Proveedores...');
  };

  const features = [
    {
      icon: BookOpen,
      title: 'Catálogo Digital',
      description: 'Publica y actualiza tu catálogo completo con búsqueda inteligente por VIN, marca y modelo.'
    },
    {
      icon: ShoppingCart,
      title: 'Órdenes Automatizadas',
      description: 'Recibe y procesa pedidos automáticamente con confirmación instantánea y seguimiento en tiempo real.'
    },
    {
      icon: TrendingUp,
      title: 'Analytics Avanzado',
      description: 'Analiza tendencias de ventas, productos más solicitados y optimiza tu inventario con datos reales.'
    },
    {
      icon: Package,
      title: 'Gestión de Inventario',
      description: 'Control total de tu stock con alertas automáticas de productos bajos y estadísticas de rotación.'
    },
    {
      icon: DollarSign,
      title: 'Facturación Integrada',
      description: 'Genera facturas automáticamente, gestiona pagos y mantén un registro contable ordenado.'
    },
    {
      icon: Globe,
      title: 'Red Nacional',
      description: 'Conecta con más de 15,000 talleres activos en toda la región y expande tu alcance de mercado.'
    }
  ];

  const stats = [
    { value: '15k+', label: 'Talleres Conectados' },
    { value: '45%', label: 'Aumento en Ventas' },
    { value: '2M+', label: 'Pedidos Procesados' },
    { value: '99.9%', label: 'Uptime Garantizado' }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl border border-purple-500/30 flex items-center justify-center">
                <div className="text-center">
                  <Package className="text-purple-400 mx-auto mb-4" size={64} />
                  <p className="text-white text-xl">Dashboard de Proveedor</p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 mb-6">
                <span className="text-purple-300 text-sm font-medium">PARA PROVEEDORES DE REPUESTOS</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Conecta con miles de
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  talleres activos
                </span>
              </h1>
              <p className="text-gray-400 text-xl mb-8 leading-relaxed">
                VERSO Proveedores te conecta directamente con talleres que necesitan tus productos. 
                Automatiza pedidos, gestiona inventario y aumenta tus ventas.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  onClick={handleDownload}
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg"
                >
                  <Download className="mr-2" size={20} />
                  Comenzar Ahora
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-purple-500 text-purple-400 hover:bg-purple-500/10 px-8 py-6 text-lg rounded-xl"
                >
                  Solicitar Demo
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-white/5 backdrop-blur-sm border-purple-500/20 p-6 text-center">
                <div className="text-3xl font-bold text-purple-400 mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Herramientas Profesionales</h2>
            <p className="text-gray-400 text-lg">Todo lo que necesitas para hacer crecer tu negocio</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="bg-white/5 backdrop-blur-sm border-purple-500/20 p-6 hover:border-purple-500/40 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="text-purple-400" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30 backdrop-blur-sm p-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Únete a la Red de Proveedores Líder
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Más de 2,000 proveedores ya confían en VERSO para gestionar sus operaciones
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input 
                type="email" 
                placeholder="Email empresarial" 
                className="flex-1 max-w-md bg-white/10 border border-purple-500/30 rounded-xl px-6 py-4 text-white placeholder:text-gray-500"
              />
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-xl">
                Solicitar Acceso
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};