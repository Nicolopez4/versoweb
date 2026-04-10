import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import {
  Search, Wrench, FileText, ShieldCheck, ClipboardList, QrCode,
  CalendarClock, TrendingUp, Users, AlertTriangle, XCircle, Timer,
  FolderX, CheckCircle, ArrowRight, Zap, BarChart3, Heart,
  Package, MessageSquare, Star, Clock, Car, RefreshCcw,
  ChevronRight, Sparkles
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

        {/* Split Visual */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500/20 to-rose-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all opacity-60" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden p-1">
              <img src={IMAGES.reportsMockup} alt="Informe Vehicular VERSO" className="w-full h-48 sm:h-56 object-cover rounded-2xl" />
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all opacity-60" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden p-1">
              <img src={IMAGES.talleresMockup} alt="VERSO Talleres Dashboard" className="w-full h-48 sm:h-56 object-cover rounded-2xl" />
            </div>
          </div>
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

/* ─── 3. PROBLEMA (Solo talleres) ─── */
const ProblemSection = () => {
  const problems = [
    { icon: FolderX, title: 'Desorden operativo', desc: 'Órdenes de trabajo en papel, sin trazabilidad ni control de lo que pasa en tu taller.' },
    { icon: TrendingUp, title: 'Pérdida de ingresos', desc: 'Servicios sin cobrar, cotizaciones olvidadas y oportunidades de venta que se escapan.' },
    { icon: XCircle, title: 'Mala gestión de clientes', desc: 'Sin seguimiento post-servicio, sin recordatorios y sin fidelización activa.' },
    { icon: Timer, title: 'Falta de control', desc: 'No sabes cuánto produce cada técnico, cuánto gasta tu taller ni cuáles son tus servicios más rentables.' },
  ];
  return (
    <section className="relative py-24 sm:py-32" data-testid="problem-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-4">El problema</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-4">
            ¿Tu taller enfrenta estos desafíos?
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            La mayoría de talleres pierden tiempo, dinero y clientes por no tener las herramientas adecuadas.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((p, i) => (
            <Card key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:border-red-500/30 transition-all duration-300" data-testid={`problem-card-${i}`}>
              <div className="w-12 h-12 rounded-2xl bg-red-500/10 flex items-center justify-center mb-5">
                <p.icon className="text-red-400" size={24} />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">{p.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{p.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── 4. SOLUCIÓN ─── */
const SolutionSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative py-24 sm:py-32" data-testid="solution-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-4">La solución</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-6">
              VERSO Talleres:{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                el software que tu taller necesita
              </span>
            </h2>
            <p className="text-neutral-400 text-base mb-8 leading-relaxed">
              Una plataforma integral diseñada para talleres automotrices que quieren crecer. Gestiona órdenes, 
              clientes, inventario, cotizaciones y mucho más desde un solo lugar.
            </p>
            <div className="space-y-4 mb-10">
              {[
                'Órdenes de trabajo 100% digitales',
                'CRM automotriz con seguimiento automático',
                'Control de inventario y repuestos',
                'Cotización directa con proveedores',
                'Reportes de rendimiento en tiempo real'
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="text-cyan-400 mt-0.5 flex-shrink-0" size={18} />
                  <span className="text-neutral-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
            <Button
              onClick={() => navigate('/talleres')}
              className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-medium hover:opacity-90 rounded-full px-8 py-4 text-base shadow-lg shadow-cyan-500/20"
              data-testid="solution-cta"
            >
              Probar VERSO Talleres gratis
              <ArrowRight className="ml-2" size={18} />
            </Button>
          </div>
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 rounded-3xl blur-2xl" />
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden p-1.5">
              <img src={IMAGES.talleresMockup} alt="VERSO Talleres" className="w-full rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─── 5. FUNCIONALIDADES GRID ─── */
const FeaturesGrid = () => {
  const features = [
    { icon: ClipboardList, title: 'Órdenes de Trabajo', desc: 'Crea, asigna y da seguimiento a cada servicio desde recepción hasta entrega.' },
    { icon: Users, title: 'Gestión de Clientes', desc: 'CRM automotriz con historial, recordatorios y comunicación directa.' },
    { icon: Package, title: 'Control de Inventario', desc: 'Gestiona repuestos e insumos con alertas de stock bajo y reposición automática.' },
    { icon: BarChart3, title: 'Reportes y Analytics', desc: 'Visualiza el rendimiento de tu taller con métricas y dashboards en tiempo real.' },
    { icon: CalendarClock, title: 'Agenda de Citas', desc: 'Calendario inteligente que optimiza tu agenda y reduce tiempos muertos.' },
    { icon: MessageSquare, title: 'Comunicación', desc: 'Notificaciones automáticas a clientes sobre el estado de su vehículo.' },
  ];
  return (
    <section className="relative py-24 sm:py-32" data-testid="features-grid-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-4">Funcionalidades</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-4">
            Todo lo que necesitas, en un solo lugar
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Herramientas diseñadas específicamente para la operación diaria de talleres automotrices.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Card key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:border-cyan-500/20 hover:-translate-y-1 transition-all duration-300" data-testid={`feature-card-${i}`}>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400/15 to-blue-500/15 flex items-center justify-center mb-5">
                <f.icon className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">{f.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─── 6. MÓDULOS DIFERENCIALES ─── */
const DifferentialModule = ({ icon: Icon, title, desc, benefits, color, reverse }) => (
  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
    <div>
      <div className={`w-12 h-12 rounded-2xl ${color === 'cyan' ? 'bg-cyan-400/15' : 'bg-fuchsia-500/15'} flex items-center justify-center mb-5`}>
        <Icon className={color === 'cyan' ? 'text-cyan-400' : 'text-fuchsia-400'} size={24} />
      </div>
      <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-white mb-3">{title}</h3>
      <p className="text-neutral-400 mb-6 leading-relaxed">{desc}</p>
      <ul className="space-y-3">
        {benefits.map((b) => (
          <li key={b} className="flex items-start gap-3 text-sm text-neutral-300">
            <CheckCircle className={`${color === 'cyan' ? 'text-cyan-400' : 'text-fuchsia-400'} flex-shrink-0 mt-0.5`} size={16} />
            {b}
          </li>
        ))}
      </ul>
    </div>
    <div className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-10 flex items-center justify-center min-h-[220px]`}>
      <Icon className={`${color === 'cyan' ? 'text-cyan-400/30' : 'text-fuchsia-400/30'}`} size={120} strokeWidth={0.7} />
    </div>
  </div>
);

const DifferentialModules = () => {
  const modules = [
    {
      icon: MessageSquare, title: 'Cotización con proveedores',
      desc: 'Solicita cotizaciones directamente desde la orden de trabajo. Compara precios, selecciona proveedores y agiliza la compra de repuestos sin salir de la plataforma.',
      benefits: ['Cotizaciones en tiempo real', 'Comparación de precios automática', 'Historial de compras por proveedor'],
      color: 'cyan', reverse: false,
    },
    {
      icon: ClipboardList, title: 'Checklist de calidad',
      desc: 'Asegura la calidad de cada servicio con listas de verificación configurables. Cada técnico marca los pasos completados y se genera evidencia automática.',
      benefits: ['Checklists personalizables por servicio', 'Evidencia fotográfica integrada', 'Control de calidad certificado'],
      color: 'cyan', reverse: true,
    },
    {
      icon: Clock, title: 'Seguimiento en tiempo real',
      desc: 'Tus clientes pueden ver el estado de su vehículo en cualquier momento. Transparencia total que genera confianza y reduce llamadas innecesarias.',
      benefits: ['Notificaciones automáticas por WhatsApp', 'Portal de seguimiento para clientes', 'Actualizaciones en cada etapa del servicio'],
      color: 'cyan', reverse: false,
    },
    {
      icon: QrCode, title: 'Código QR vehicular',
      desc: 'Cada vehículo registrado en VERSO tiene su propio código QR con acceso al historial completo de servicios. Perfecto para generar confianza en la reventa.',
      benefits: ['QR único por vehículo', 'Historial de servicios accesible', 'Aumenta el valor del vehículo'],
      color: 'cyan', reverse: true,
    },
    {
      icon: RefreshCcw, title: 'Planes de mantenimiento',
      desc: 'Configura planes de mantenimiento preventivo para los vehículos de tus clientes. El sistema envía recordatorios automáticos cuando toca el siguiente servicio.',
      benefits: ['Recordatorios automáticos', 'Planes personalizados por vehículo', 'Fidelización de clientes garantizada'],
      color: 'cyan', reverse: false,
    },
  ];
  return (
    <section className="relative py-24 sm:py-32" data-testid="modules-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-4">Módulos diferenciales</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-4">
            Lo que hace a VERSO Talleres{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">único</span>
          </h2>
        </div>
        {modules.map((m, i) => (
          <DifferentialModule key={i} {...m} />
        ))}
      </div>
    </section>
  );
};

/* ─── 7. BENEFICIOS ─── */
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
        <ProblemSection />
        <SolutionSection />
        <FeaturesGrid />
        <DifferentialModules />
        <BenefitsSection />
        <PlansSection />
        <ReportsFeatureSection />
        <ComingSoonSection />
        <FinalCTA />
      </div>
    </div>
  );
};
