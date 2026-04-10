import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import {
  Search, Wrench, FileText, ShieldCheck, ClipboardList, QrCode,
  CalendarClock, TrendingUp, Users, CheckCircle, ArrowRight, Zap, BarChart3, Heart,
  Package, Star, Clock, Car, RefreshCcw, Sparkles
} from 'lucide-react';

const IMAGES = {
  heroBg: 'https://static.prod-images.emergentagent.com/jobs/be8972e1-9b2a-40a0-99d4-1b2efed42d9e/images/f28605a95e857a4bd43b88a9cc496d289a68e6d150160382b7645d8da3ac8ce0.png',
  reportsMockup: 'https://static.prod-images.emergentagent.com/jobs/be8972e1-9b2a-40a0-99d4-1b2efed42d9e/images/d462038b24a2526de16a0850a77aed99417480fc7fc4b69fd4e02c5c1e9d455f.png',
  talleresMockup: 'https://static.prod-images.emergentagent.com/jobs/be8972e1-9b2a-40a0-99d4-1b2efed42d9e/images/2e12887320a433f4b237f9545c53fe3eccc2e6ab72703adb1819dbd78bb4a6e7.png',
};

/* ─── 1. HERO ─── */
const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20" data-testid="hero-section">
      <img src={IMAGES.heroBg} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-screen" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 w-full">
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-6" data-testid="hero-overline">
            Ecosistema Automotriz Digital
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-none text-white mb-6">
            Descubre todo lo que tu{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-rose-400">vehículo</span>
            {' '}y tu{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">taller</span>
            {' '}pueden hacer con VERSO
          </h1>
          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Consulta el historial de cualquier vehículo o transforma tu taller con tecnología diseñada para crecer.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => navigate('/reportes')}
              className="bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white font-medium hover:opacity-90 rounded-full px-8 py-4 text-base shadow-lg shadow-fuchsia-500/20 w-full sm:w-auto"
              data-testid="hero-cta-reports"
            >
              <Search className="mr-2" size={18} />
              Comprar informe vehicular
            </Button>
            <Button
              onClick={() => navigate('/talleres')}
              className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-medium hover:opacity-90 rounded-full px-8 py-4 text-base shadow-lg shadow-cyan-500/20 w-full sm:w-auto"
              data-testid="hero-cta-talleres"
            >
              <Wrench className="mr-2" size={18} />
              Probar VERSO Talleres
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { value: '+15,000', label: 'Talleres activos', icon: Wrench },
            { value: '+500K', label: 'Informes generados', icon: FileText },
            { value: '98%', label: 'Clientes satisfechos', icon: Star },
            { value: '24/7', label: 'Disponibilidad', icon: Zap },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center hover:border-purple-500/30 transition-all duration-300" data-testid={`hero-stat-${i}`}>
              <stat.icon className="text-purple-400 mx-auto mb-2" size={20} />
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{stat.value}</div>
              <div className="text-neutral-400 text-xs sm:text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── 2. QUICK SELECTION ─── */
const QuickSelection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative py-24 sm:py-32" data-testid="quick-selection-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-400 mb-4">Elige tu camino</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
            ¿Qué necesitas hoy?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Reports Card */}
          <Card className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10 hover:border-fuchsia-500/30 hover:-translate-y-1 transition-all duration-300 group" data-testid="quick-card-reports">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-fuchsia-500/20 to-rose-500/20 flex items-center justify-center mb-6">
              <Car className="text-fuchsia-400" size={28} />
            </div>
            <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-white mb-3">Informe Vehicular</h3>
            <p className="text-neutral-400 mb-6 leading-relaxed">
              Consulta el historial completo de un vehículo antes de comprar. Toma decisiones informadas con datos verificados.
            </p>
            <ul className="space-y-3 mb-8">
              {['Historial de mantenimientos', 'Accidentes y siniestros', 'Propietarios anteriores', 'Multas y estado legal'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-neutral-300">
                  <CheckCircle className="text-fuchsia-400 flex-shrink-0" size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <Button
              onClick={() => navigate('/reportes')}
              className="bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white font-medium hover:opacity-90 rounded-full px-8 py-4 w-full"
              data-testid="quick-btn-reports"
            >
              Comprar informe
              <ArrowRight className="ml-2" size={16} />
            </Button>
          </Card>

          {/* Talleres Card */}
          <Card className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10 hover:border-cyan-500/30 hover:-translate-y-1 transition-all duration-300 group" data-testid="quick-card-talleres">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-500/20 flex items-center justify-center mb-6">
              <Wrench className="text-cyan-400" size={28} />
            </div>
            <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-white mb-3">VERSO Talleres</h3>
            <p className="text-neutral-400 mb-6 leading-relaxed">
              Digitaliza y automatiza la operación de tu taller. Todo lo que necesitas en una sola plataforma.
            </p>
            <ul className="space-y-3 mb-8">
              {['Órdenes de trabajo digitales', 'Gestión de clientes (CRM)', 'Control total de operación', 'Reportes y analytics'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-neutral-300">
                  <CheckCircle className="text-cyan-400 flex-shrink-0" size={16} />
                  {item}
                </li>
              ))}
            </ul>
            <Button
              onClick={() => navigate('/talleres')}
              className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-medium hover:opacity-90 rounded-full px-8 py-4 w-full"
              data-testid="quick-btn-talleres"
            >
              Probar gratis
              <ArrowRight className="ml-2" size={16} />
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

/* ─── 3. RESUMEN VERSO TALLERES ─── */
const TalleresResumen = () => {
  const navigate = useNavigate();
  const highlights = [
    { icon: ClipboardList, title: 'Órdenes de Trabajo', desc: 'Digitales, con seguimiento de estados y asignación a técnicos.' },
    { icon: Users, title: 'Gestión de Clientes', desc: 'CRM automotriz con historial, recordatorios y fidelización.' },
    { icon: Package, title: 'Inventario y Repuestos', desc: 'Control de stock con alertas y cotización directa a proveedores.' },
    { icon: BarChart3, title: 'Reportes y Analytics', desc: 'Dashboards en tiempo real para medir el rendimiento de tu taller.' },
    { icon: QrCode, title: 'Código QR Vehicular', desc: 'Historial de servicios accesible desde un QR único por vehículo.' },
    { icon: CalendarClock, title: 'Planes de Mantenimiento', desc: 'Recordatorios automáticos que fidelizan a tus clientes.' },
  ];
  return (
    <section className="relative py-24 sm:py-32" data-testid="talleres-resumen-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-4">VERSO Talleres</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-4">
            Digitaliza tu taller con{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              tecnología que funciona
            </span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Software completo para talleres mecánicos. Gestiona órdenes, clientes, inventario y mucho más.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {highlights.map((h, i) => (
            <Card key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-7 hover:border-cyan-500/30 hover:-translate-y-1 transition-all duration-300" data-testid={`talleres-highlight-${i}`}>
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400/15 to-blue-500/15 flex items-center justify-center mb-4">
                <h.icon className="text-cyan-400" size={22} />
              </div>
              <h3 className="text-base font-medium text-white mb-1.5">{h.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{h.desc}</p>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={() => navigate('/talleres')}
            className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-medium hover:opacity-90 rounded-full px-8 py-4 text-base shadow-lg shadow-cyan-500/20"
            data-testid="talleres-ver-mas-btn"
          >
            Ver todas las funcionalidades
            <ArrowRight className="ml-2" size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
};

/* ─── 4. BENEFICIOS ─── */
const BenefitsSection = () => {
  const benefits = [
    { icon: TrendingUp, title: 'Más ingresos', desc: 'Aumenta tu facturación con cotizaciones rápidas, seguimiento de servicios y planes de mantenimiento que generan recurrencia.', stat: '+35%', statLabel: 'ingresos promedio' },
    { icon: ShieldCheck, title: 'Menos errores', desc: 'Elimina el papeleo, los olvidos y los errores manuales. Cada proceso está digitalizado y controlado.', stat: '-80%', statLabel: 'errores operativos' },
    { icon: Heart, title: 'Más clientes fieles', desc: 'Seguimiento automático, recordatorios y transparencia que convierten clientes ocasionales en clientes de por vida.', stat: '3x', statLabel: 'retención de clientes' },
  ];
  return (
    <section className="relative py-24 sm:py-32" data-testid="benefits-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-4">Resultados reales</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
            Beneficios que impactan tu negocio
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <Card key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10 hover:border-cyan-500/20 transition-all duration-300" data-testid={`benefit-card-${i}`}>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-blue-500/15 flex items-center justify-center mb-5">
                <b.icon className="text-cyan-400" size={24} />
              </div>
              <div className="mb-5">
                <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">{b.stat}</span>
                <span className="text-neutral-500 text-sm ml-2">{b.statLabel}</span>
              </div>
              <h3 className="text-lg font-medium text-white mb-2">{b.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{b.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── 8. PLANES ─── */
const PlansSection = () => {
  const navigate = useNavigate();
  const plans = [
    {
      name: 'Básico',
      price: 'Gratis',
      period: 'para siempre',
      desc: 'Ideal para talleres que quieren empezar a digitalizarse.',
      features: ['Hasta 50 órdenes/mes', '1 usuario', 'Gestión básica de clientes', 'Reportes esenciales'],
      cta: 'Empezar gratis',
      popular: false,
    },
    {
      name: 'Profesional',
      price: '$99.000',
      period: '/mes',
      desc: 'Para talleres en crecimiento que buscan eficiencia.',
      features: ['Órdenes ilimitadas', 'Hasta 5 usuarios', 'CRM completo', 'Cotización proveedores', 'Checklist de calidad', 'Seguimiento tiempo real'],
      cta: 'Probar 14 días gratis',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Personalizado',
      period: '',
      desc: 'Para redes de talleres y operaciones a gran escala.',
      features: ['Todo en Profesional', 'Usuarios ilimitados', 'Multi-sede', 'API personalizada', 'Soporte dedicado', 'Onboarding asistido'],
      cta: 'Contactar ventas',
      popular: false,
    },
  ];
  return (
    <section className="relative py-24 sm:py-32" data-testid="plans-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-4">Planes y precios</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-4">
            Un plan para cada taller
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            Empieza gratis y escala a medida que tu taller crece.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <Card
              key={i}
              className={`rounded-3xl p-8 sm:p-10 transition-all duration-300 relative ${
                plan.popular
                  ? 'bg-gradient-to-b from-cyan-400/10 to-[#111111] border-2 border-cyan-400/40 hover:-translate-y-1'
                  : 'bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 hover:-translate-y-1'
              }`}
              data-testid={`plan-card-${plan.name.toLowerCase()}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                    Más popular
                  </span>
                </div>
              )}
              <h3 className="text-lg font-medium text-white mb-2">{plan.name}</h3>
              <div className="mb-2">
                <span className="text-3xl font-bold text-white">{plan.price}</span>
                {plan.period && <span className="text-neutral-500 text-sm ml-1">{plan.period}</span>}
              </div>
              <p className="text-neutral-400 text-sm mb-6">{plan.desc}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-neutral-300">
                    <CheckCircle className="text-cyan-400 flex-shrink-0 mt-0.5" size={14} />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => navigate('/talleres')}
                className={`w-full rounded-full py-4 font-medium ${
                  plan.popular
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white hover:opacity-90 shadow-lg shadow-cyan-500/20'
                    : 'border border-white/10 text-white hover:bg-white/5 bg-transparent'
                }`}
                data-testid={`plan-btn-${plan.name.toLowerCase()}`}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── 9. INFORMES VEHICULARES ─── */
const ReportsFeatureSection = () => {
  const navigate = useNavigate();
  const includes = [
    'Historial completo de mantenimientos',
    'Registro de accidentes y siniestros',
    'Historial de propietarios',
    'Estado de multas y comparendos',
    'Vigencia SOAT y tecnomecánica',
    'Kilometraje verificado',
    'Alertas y recomendaciones',
    'Certificado de verificación VERSO',
  ];
  return (
    <section className="relative py-24 sm:py-32" data-testid="reports-feature-section">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-fuchsia-500/5 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative group order-2 lg:order-1">
            <div className="absolute -inset-2 bg-gradient-to-r from-fuchsia-500/10 to-rose-500/10 rounded-3xl blur-2xl" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden p-1.5">
              <img src={IMAGES.reportsMockup} alt="Informe Vehicular" className="w-full rounded-2xl" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-400 mb-4">Informes vehiculares</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-4">
              Compra con seguridad.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 to-rose-400">
                Consulta el historial antes de decidir
              </span>
            </h2>
            <p className="text-neutral-400 mb-8 leading-relaxed">
              Antes de comprar un vehículo usado, consulta su historial completo verificado por la red VERSO. 
              Evita sorpresas y toma la mejor decisión.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {includes.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-neutral-300">
                  <CheckCircle className="text-fuchsia-400 flex-shrink-0 mt-0.5" size={14} />
                  {item}
                </div>
              ))}
            </div>
            <Button
              onClick={() => navigate('/reportes')}
              className="bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white font-medium hover:opacity-90 rounded-full px-8 py-4 text-base shadow-lg shadow-fuchsia-500/20"
              data-testid="reports-section-cta"
            >
              <Search className="mr-2" size={18} />
              Comprar informe vehicular
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── 10. PRÓXIMAMENTE ─── */
const ComingSoonSection = () => {
  const upcoming = [
    {
      title: 'VERSO Propietarios',
      desc: 'La app definitiva para dueños de vehículos. Lleva el control de mantenimientos, gastos y documentos de tu vehículo en un solo lugar.',
      icon: Car,
      color: 'fuchsia',
    },
    {
      title: 'VERSO Proveedores',
      desc: 'Conecta tu catálogo con miles de talleres. Recibe pedidos automáticos, gestiona inventario y haz crecer tu negocio de repuestos.',
      icon: Package,
      color: 'cyan',
    },
  ];
  return (
    <section className="relative py-24 sm:py-32" data-testid="coming-soon-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6">
            <Sparkles className="text-amber-400" size={14} />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">Próximamente</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-4">
            El ecosistema VERSO sigue creciendo
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Estamos construyendo nuevas herramientas para conectar a todos los actores de la industria automotriz.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {upcoming.map((item, i) => (
            <Card key={i} className="bg-[#111111] border border-dashed border-[#404040] rounded-3xl p-8 sm:p-10 relative overflow-hidden" data-testid={`coming-soon-${i}`}>
              <div className="absolute top-4 right-4">
                <span className="bg-amber-400/10 text-amber-400 text-xs font-semibold px-3 py-1 rounded-full border border-amber-400/20">
                  Pronto
                </span>
              </div>
              <div className={`w-14 h-14 rounded-2xl ${item.color === 'fuchsia' ? 'bg-fuchsia-500/15' : 'bg-cyan-400/15'} flex items-center justify-center mb-6`}>
                <item.icon className={item.color === 'fuchsia' ? 'text-fuchsia-400' : 'text-cyan-400'} size={28} />
              </div>
              <h3 className="text-xl font-medium text-white mb-3">{item.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── 11. CTA FINAL ─── */
const FinalCTA = () => {
  const navigate = useNavigate();
  return (
    <section className="relative py-24 sm:py-32" data-testid="final-cta-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 via-transparent to-cyan-400/5" />
          <div className="relative">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-4">
              Empieza hoy con VERSO
            </h2>
            <p className="text-neutral-400 max-w-xl mx-auto mb-10 leading-relaxed">
              Ya sea que necesites consultar el historial de un vehículo o transformar la operación de tu taller, 
              VERSO tiene la solución para ti.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={() => navigate('/reportes')}
                className="bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white font-medium hover:opacity-90 rounded-full px-8 py-4 text-base shadow-lg shadow-fuchsia-500/20 w-full sm:w-auto"
                data-testid="final-cta-reports"
              >
                <Search className="mr-2" size={18} />
                Comprar informe
              </Button>
              <Button
                onClick={() => navigate('/talleres')}
                className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-medium hover:opacity-90 rounded-full px-8 py-4 text-base shadow-lg shadow-cyan-500/20 w-full sm:w-auto"
                data-testid="final-cta-talleres"
              >
                <Wrench className="mr-2" size={18} />
                Probar gratis
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

/* ─── HOME PAGE ─── */
export const Home = () => {
  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 min-h-screen">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="relative">
        <HeroSection />
        <QuickSelection />
        <TalleresResumen />
        <BenefitsSection />
        <PlansSection />
        <ReportsFeatureSection />
        <ComingSoonSection />
        <FinalCTA />
      </div>
    </div>
  );
};
