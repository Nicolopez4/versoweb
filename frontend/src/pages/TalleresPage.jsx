import React from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Activity, Calendar, Heart, Download, CheckCircle, Users, TrendingUp, Clock } from 'lucide-react';
import { toast } from 'sonner';

export const TalleresPage = () => {
  const handleDownload = () => {
    toast.success('Preparando descarga de VERSO Talleres...');
  };

  const features = [
    {
      icon: Activity,
      title: 'Diagnóstico Digital',
      description: 'Sistema avanzado de diagnóstico vehicular con conexión directa a bases de datos OEM y reportes instantáneos.'
    },
    {
      icon: Calendar,
      title: 'Gestión de Citas',
      description: 'Calendario inteligente que optimiza tu agenda, reduce tiempos muertos y mejora la experiencia del cliente.'
    },
    {
      icon: Heart,
      title: 'CRM Automotriz',
      description: 'Mantén relaciones duraderas con tus clientes mediante seguimiento automatizado y notificaciones personalizadas.'
    },
    {
      icon: Users,
      title: 'Gestión de Equipo',
      description: 'Administra tu personal, asigna trabajos y monitorea el desempeño de tu equipo en tiempo real.'
    },
    {
      icon: TrendingUp,
      title: 'Analytics Avanzado',
      description: 'Reportes detallados de ventas, servicios más solicitados y tendencias para tomar mejores decisiones.'
    },
    {
      icon: Clock,
      title: 'Control de Tiempo',
      description: 'Registra tiempo de trabajo, controla la productividad y factura con precisión cada servicio realizado.'
    }
  ];

  const benefits = [
    'Aumenta la productividad de tu taller hasta un 40%',
    'Reduce tiempos de espera y mejora la satisfacción del cliente',
    'Gestiona inventario de repuestos con alertas automáticas',
    'Genera facturas y reportes profesionales instantáneamente',
    'Sincroniza todos tus dispositivos en la nube',
    'Acceso desde cualquier lugar: móvil, tablet o computadora'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-cyan-900/20 to-slate-900"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-4 py-2 mb-6">
                <span className="text-cyan-300 text-sm font-medium">PARA TALLERES MECÁNICOS</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Transforma tu taller en
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  una operación digital
                </span>
              </h1>
              <p className="text-gray-400 text-xl mb-8 leading-relaxed">
                VERSO Talleres es la solución integral que necesitas para modernizar tu negocio. 
                Gestiona citas, clientes, inventario y diagnósticos desde una sola plataforma.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  onClick={handleDownload}
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg"
                >
                  <Download className="mr-2" size={20} />
                  Descargar Ahora
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg rounded-xl"
                >
                  Ver Demo
                </Button>
              </div>

              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span>✓ Gratis por 30 días</span>
                <span>•</span>
                <span>✓ Sin tarjeta de crédito</span>
                <span>•</span>
                <span>✓ Soporte incluido</span>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl border border-cyan-500/30 flex items-center justify-center">
                <div className="text-center">
                  <Activity className="text-cyan-400 mx-auto mb-4" size={64} />
                  <p className="text-white text-xl">Vista Previa de la App</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Funcionalidades Completas</h2>
            <p className="text-gray-400 text-lg">Todo lo que necesitas para gestionar tu taller de manera profesional</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="bg-white/5 backdrop-blur-sm border-cyan-500/20 p-6 hover:border-cyan-500/40 transition-all duration-300 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="text-cyan-400" size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Beneficios que
                <br />
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  transformarán tu negocio
                </span>
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Miles de talleres ya confían en VERSO para optimizar sus operaciones diarias
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-cyan-400 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card className="bg-white/5 backdrop-blur-sm border-cyan-500/20 p-8">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Comienza Gratis Hoy</h3>
                <p className="text-gray-400">30 días de prueba sin compromiso</p>
              </div>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Nombre del taller" 
                  className="w-full bg-white/10 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder:text-gray-500"
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="w-full bg-white/10 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder:text-gray-500"
                />
                <input 
                  type="tel" 
                  placeholder="Teléfono" 
                  className="w-full bg-white/10 border border-cyan-500/30 rounded-xl px-4 py-3 text-white placeholder:text-gray-500"
                />
                <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white py-6 rounded-xl">
                  Descargar App Gratis
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};