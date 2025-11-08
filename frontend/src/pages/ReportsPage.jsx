import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Search, FileText, CheckCircle, Shield, Clock, BarChart } from 'lucide-react';
import { toast } from 'sonner';

export const ReportsPage = () => {
  const [searchType, setSearchType] = useState('vin');
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = () => {
    if (!searchValue.trim()) {
      toast.error('Por favor ingresa un VIN o PLACA válido');
      return;
    }
    toast.success(`Buscando historial para ${searchType.toUpperCase()}: ${searchValue}`);
    setTimeout(() => {
      toast.info('Reporte disponible para compra');
    }, 1500);
  };

  const features = [
    {
      icon: FileText,
      title: 'Historial Completo',
      description: 'Accede al historial completo de mantenimiento, reparaciones y servicios realizados al vehículo.'
    },
    {
      icon: Shield,
      title: 'Verificación de Accidentes',
      description: 'Conoce si el vehículo ha estado involucrado en accidentes y el nivel de daños reportados.'
    },
    {
      icon: Clock,
      title: 'Kilometraje Verificado',
      description: 'Verificación del kilometraje real del vehículo para evitar fraudes y manipulaciones.'
    },
    {
      icon: BarChart,
      title: 'Valoración del Vehículo',
      description: 'Obtén una estimación del valor de mercado basada en el historial y condición del vehículo.'
    }
  ];

  const plans = [
    {
      name: 'Reporte Básico',
      price: '$9.99',
      features: ['Historial de mantenimiento', 'Verificación de VIN', 'Reporte de accidentes', 'Soporte por email']
    },
    {
      name: 'Reporte Premium',
      price: '$19.99',
      features: ['Todo lo del plan básico', 'Valoración de mercado', 'Historial de propietarios', 'Alertas de fraude', 'Soporte prioritario'],
      popular: true
    },
    {
      name: 'Reporte Profesional',
      price: '$29.99',
      features: ['Todo lo del plan premium', 'Inspección técnica detallada', 'Certificado de autenticidad', 'Consultoría personalizada', 'Soporte 24/7']
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Informes del Historial
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Vehicular VERSO
            </span>
          </h1>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto mb-12">
            Toma decisiones informadas con reportes detallados del historial completo de cualquier vehículo
          </p>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white/5 backdrop-blur-sm border-purple-500/20 p-8">
              <div className="flex space-x-2 mb-6">
                <Button
                  onClick={() => setSearchType('vin')}
                  className={`flex-1 rounded-xl transition-all duration-300 ${
                    searchType === 'vin'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  VIN
                </Button>
                <Button
                  onClick={() => setSearchType('placa')}
                  className={`flex-1 rounded-xl transition-all duration-300 ${
                    searchType === 'placa'
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                >
                  PLACA
                </Button>
              </div>

              <div className="relative mb-6">
                <Input
                  type="text"
                  placeholder={searchType === 'vin' ? 'Ingresa el VIN' : 'Ingresa la PLACA'}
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
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">¿Qué incluye tu reporte?</h2>
            <p className="text-gray-400 text-lg">Información completa y verificada para tu tranquilidad</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="bg-white/5 backdrop-blur-sm border-purple-500/20 p-6 hover:border-purple-500/40 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4">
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

      {/* Pricing */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Planes y Precios</h2>
            <p className="text-gray-400 text-lg">Elige el plan que mejor se adapte a tus necesidades</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Card key={index} className={`p-8 ${plan.popular ? 'bg-gradient-to-b from-purple-500/20 to-transparent border-purple-500/40 scale-105' : 'bg-white/5 border-purple-500/20'} backdrop-blur-sm transition-all duration-300 hover:scale-105`}>
                {plan.popular && (
                  <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                    MÁS POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-purple-400 mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-gray-300">
                      <CheckCircle className="text-purple-400 mt-1 flex-shrink-0" size={16} />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className={`w-full ${plan.popular ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600' : 'bg-white/10 hover:bg-white/20'} text-white rounded-xl py-6`}>
                  Obtener Reporte
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};