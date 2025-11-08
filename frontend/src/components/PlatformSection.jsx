import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { LogIn, Shield, Zap, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';

export const PlatformSection = () => {
  const handleAccess = () => {
    toast.info('Redirigiendo a la plataforma de proveedores...');
  };

  const platformFeatures = [
    {
      icon: Shield,
      title: 'Seguridad Certificada',
      description: 'Protección de datos con encriptación de nivel bancario'
    },
    {
      icon: Zap,
      title: 'Acceso Instantáneo',
      description: 'Disponible 24/7 desde cualquier dispositivo'
    },
    {
      icon: BarChart3,
      title: 'Dashboard Completo',
      description: 'Visualiza todas tus métricas en tiempo real'
    }
  ];

  return (
    <section id="plataforma" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-purple-900/10 to-slate-900"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
            <span className="text-cyan-300 text-sm font-medium">PLATAFORMA WEB</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Accede a tu
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Panel de Control VERSO
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Gestiona tu negocio desde la plataforma web. Acceso completo a todas las funcionalidades 
            desde tu navegador, sin necesidad de descargas.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Card className="bg-white/5 backdrop-blur-xl border-cyan-500/20 p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {platformFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mx-auto mb-4">
                      <Icon className="text-cyan-400" size={28} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-400 text-sm">{feature.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="text-center">
              <Button 
                onClick={handleAccess}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-12 py-6 text-lg rounded-xl shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all duration-300"
              >
                <LogIn className="mr-2" size={20} />
                Acceder a la Plataforma
              </Button>
              <p className="text-gray-400 text-sm mt-4">
                ¿No tienes cuenta?{' '}
                <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  Regístrate gratis
                </button>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};