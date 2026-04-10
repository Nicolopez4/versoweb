import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '../components/ui/dialog';
import { Search, FileText, CheckCircle, Shield, Clock, BarChart, Database, Award, TrendingUp, AlertCircle, Car } from 'lucide-react';
import { toast } from 'sonner';

export const ReportsPage = () => {
  const [searchType, setSearchType] = useState('vin');
  const [searchValue, setSearchValue] = useState('');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleSearch = () => {
    if (!searchValue.trim()) {
      toast.error('Por favor ingresa un VIN o PLACA válido');
      return;
    }
    setShowConfirmDialog(true);
  };

  const handleConfirmSearch = () => {
    setShowConfirmDialog(false);
    toast.success(`Buscando historial para ${searchType.toUpperCase()}: ${searchValue}`);
    setTimeout(() => {
      window.location.href = `/informe?type=${searchType}&value=${searchValue}`;
    }, 1500);
  };

  const features = [
    {
      icon: Database,
      title: 'Base de Datos Centralizada',
      description: 'Accede al historial completo almacenado en la nube de VERSO, la plataforma líder de la región.'
    },
    {
      icon: FileText,
      title: 'Historial Detallado',
      description: 'Visualiza todos los mantenimientos y reparaciones realizados en cualquier taller conectado a VERSO.'
    },
    {
      icon: Shield,
      title: 'Información Verificada',
      description: 'Datos verificados y certificados por talleres autorizados en toda la red VERSO.'
    },
    {
      icon: Clock,
      title: 'Historial Completo',
      description: 'Desde el primer mantenimiento hasta la última reparación, todo registrado y actualizado.'
    },
    {
      icon: BarChart,
      title: 'Valoración del Vehículo',
      description: 'Determina el valor real del vehículo basado en su historial de mantenimiento documentado.'
    },
    {
      icon: Award,
      title: 'Certificado de Autenticidad',
      description: 'Cada reporte incluye certificación de los datos consultados para mayor confianza.'
    }
  ];

  const benefits = [
    'Evita comprar vehículos con problemas ocultos',
    'Conoce el estado real de mantenimiento del vehículo',
    'Accede a información de talleres certificados en toda la red',
    'Toma decisiones informadas antes de comprar',
    'Verifica el kilometraje real del vehículo',
    'Historial actualizado en tiempo real desde la nube'
  ];

  const whatsIncluded = [
    'Historial completo de mantenimientos preventivos',
    'Registro de todas las reparaciones realizadas',
    'Detalles de repuestos e insumos utilizados',
    'Evidencia fotográfica de servicios realizados',
    'Listas de chequeo de calidad completadas',
    'Fecha y taller donde se realizó cada servicio',
    'Estado de planes de mantenimiento',
    'Diagnósticos registrados en el sistema'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/30 rounded-full px-4 py-2 mb-6">
            <Database className="text-purple-400" size={16} />
            <span className="text-purple-300 text-sm font-medium">VERSO NUBE - Historial Vehicular</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            El historial completo de
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              tu vehículo en un solo lugar
            </span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-12">
            Accede al repositorio central de historiales vehiculares de VERSO. Consulta todos los mantenimientos 
            y reparaciones realizados en talleres conectados a nuestra red en toda la región.
          </p>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white/5 backdrop-blur-sm border-purple-500/20 p-8">
              <div className="flex space-x-2 mb-6">
                <Button
                  onClick={() => setSearchType('vin')}
                  className={`flex-1 rounded-xl transition-all duration-300 ${
                    searchType === 'vin'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  BUSCAR POR VIN
                </Button>
                <Button
                  onClick={() => setSearchType('placa')}
                  className={`flex-1 rounded-xl transition-all duration-300 ${
                    searchType === 'placa'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  BUSCAR POR PLACA
                </Button>
              </div>

              <div className="relative mb-6">
                <Input
                  type="text"
                  placeholder={searchType === 'vin' ? 'Ingresa el VIN del vehículo' : 'Ingresa la PLACA del vehículo'}
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  className="bg-white/10 border-purple-500/30 text-white placeholder:text-gray-500 h-14 text-lg rounded-xl focus:border-purple-500 focus:ring-purple-500"
                />
                <Button
                  onClick={handleSearch}
                  className="absolute right-2 top-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 h-10 px-6 rounded-lg"
                >
                  <Search size={18} />
                </Button>
              </div>
              
              <p className="text-gray-400 text-sm">
                Consulta el historial completo almacenado en la nube de VERSO
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="relative py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-black to-slate-900"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">¿Qué incluye el informe VERSO?</h2>
            <p className="text-gray-400 text-lg">Información detallada de cada servicio realizado al vehículo</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-16">
            {whatsIncluded.map((item, index) => (
              <div key={index} className="flex items-start space-x-3 bg-white/5 backdrop-blur-sm border border-purple-500/20 p-4 rounded-xl">
                <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Características del Sistema VERSO Nube</h2>
            <p className="text-gray-400 text-lg">La plataforma central de historiales vehiculares</p>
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

      {/* Benefits */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                ¿Por qué necesitas el
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  informe VERSO?
                </span>
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Toma decisiones inteligentes con información verificada y actualizada en tiempo real
              </p>

              <div className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <TrendingUp className="text-purple-400 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={handleSearch}
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg"
              >
                Obtener Informe Ahora
              </Button>
            </div>

            <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30 backdrop-blur-sm p-8">
              <div className="text-center mb-6">
                <Database className="text-purple-400 mx-auto mb-4" size={48} />
                <h3 className="text-2xl font-bold text-white mb-2">Historial Centralizado</h3>
                <p className="text-gray-300">Plataforma líder de historiales vehiculares</p>
              </div>
              <div className="space-y-4">
                <div className="bg-white/5 border border-purple-500/20 rounded-xl p-4">
                  <div className="text-3xl font-bold text-purple-400 mb-1">100%</div>
                  <div className="text-gray-400 text-sm">Datos Verificados</div>
                </div>
                <div className="bg-white/5 border border-purple-500/20 rounded-xl p-4">
                  <div className="text-3xl font-bold text-purple-400 mb-1">24/7</div>
                  <div className="text-gray-400 text-sm">Acceso Instantáneo</div>
                </div>
                <div className="bg-white/5 border border-purple-500/20 rounded-xl p-4">
                  <div className="text-3xl font-bold text-purple-400 mb-1">+15k</div>
                  <div className="text-gray-400 text-sm">Talleres Conectados</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-purple-500/30 backdrop-blur-sm p-12 text-center">
            <h2 className="text-4xl font-bold text-white mb-4">
              Consulta el Historial Antes de Comprar
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Únete a miles de usuarios que toman decisiones inteligentes con VERSO
            </p>
            <Button 
              onClick={handleSearch}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-12 py-6 text-lg rounded-xl"
            >
              <Search className="mr-2" size={20} />
              Buscar Historial Ahora
            </Button>
          </Card>
        </div>
      </section>

      {/* Modal de Confirmación de Datos */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="bg-slate-900 border border-purple-500/30 backdrop-blur-xl shadow-2xl shadow-purple-500/10 sm:rounded-2xl max-w-md" data-testid="confirm-search-dialog">
          <DialogHeader className="text-center sm:text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center mb-4">
              <Car className="text-purple-400" size={32} />
            </div>
            <DialogTitle className="text-2xl font-bold text-white">
              Confirma tus datos
            </DialogTitle>
            <DialogDescription className="text-gray-400 mt-2">
              Verifica que la información ingresada sea correcta antes de generar el informe
            </DialogDescription>
          </DialogHeader>

          <div className="my-4 space-y-4">
            <div className="bg-white/5 border border-purple-500/20 rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-400 text-sm font-medium">Tipo de búsqueda</span>
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-3 py-1 rounded-full font-semibold uppercase">
                  {searchType}
                </span>
              </div>
              <div className="border-t border-purple-500/10 pt-3">
                <span className="text-gray-400 text-sm font-medium block mb-1">
                  {searchType === 'vin' ? 'Número VIN' : 'Número de Placa'}
                </span>
                <p className="text-white text-xl font-mono font-bold tracking-wider" data-testid="confirm-search-value">
                  {searchValue}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
              <AlertCircle className="text-yellow-400 flex-shrink-0 mt-0.5" size={18} />
              <p className="text-yellow-300/80 text-sm">
                Asegúrate de que el {searchType === 'vin' ? 'VIN' : 'número de placa'} esté escrito correctamente. Un dato incorrecto puede generar resultados erróneos.
              </p>
            </div>
          </div>

          <DialogFooter className="flex flex-col sm:flex-row gap-3 sm:gap-2">
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
              className="border-purple-500/30 text-gray-300 hover:bg-purple-500/10 hover:text-white rounded-xl"
              data-testid="confirm-cancel-btn"
            >
              Corregir datos
            </Button>
            <Button
              onClick={handleConfirmSearch}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl shadow-lg shadow-purple-500/20"
              data-testid="confirm-search-btn"
            >
              <Search className="mr-2" size={16} />
              Confirmar y Buscar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};