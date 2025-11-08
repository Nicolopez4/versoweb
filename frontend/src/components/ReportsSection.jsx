import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Search, FileText, Users } from 'lucide-react';
import { toast } from 'sonner';

export const ReportsSection = () => {
  const [searchType, setSearchType] = useState('vin');
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = () => {
    if (!searchValue.trim()) {
      toast.error('Por favor ingresa un VIN o PLACA válido');
      return;
    }
    toast.success(`Buscando historial para ${searchType.toUpperCase()}: ${searchValue}`);
    // Mock search - in real app would call API
    setTimeout(() => {
      toast.info('Reporte disponible para compra');
    }, 1500);
  };

  return (
    <section id="reportes" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-purple-900/10 to-slate-900"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Informes del historial
            <br />
            Vehicular <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">VERSO</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Accede al historial completo de cualquier vehículo. Conoce su pasado, toma decisiones informadas.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="bg-white/5 backdrop-blur-sm border-purple-500/20 p-8">
            {/* Toggle VIN/PLACA */}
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

            {/* Search input */}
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

            {/* Help text */}
            <div className="space-y-3 text-sm">
              <p className="text-gray-400">
                ¿Tienes problemas?{' '}
                <button className="text-purple-400 hover:text-purple-300 transition-colors">
                  Contáctanos
                </button>
              </p>
              <p className="text-gray-400">
                Lleva tu plan de mantenimientos con{' '}
                <span className="text-purple-400 font-semibold">VERSO</span>
              </p>
            </div>

            {/* Social proof */}
            <div className="mt-8 flex items-center justify-center space-x-3 pt-6 border-t border-purple-500/20">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i} 
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-slate-900 flex items-center justify-center text-white font-semibold text-xs"
                  >
                    {i}
                  </div>
                ))}
              </div>
              <div className="flex items-center space-x-2 text-gray-400">
                <Users size={18} />
                <span className="text-sm font-medium">400k descargas</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};