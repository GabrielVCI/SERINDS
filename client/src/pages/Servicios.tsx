import { useEffect } from 'react';
import { Shield, Zap, Users } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Servicios() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target as HTMLElement;
          element.style.animation = 'slideUp 0.6s ease-out forwards';
          element.style.opacity = '1';
        }
      });
    }, { threshold: 0.1 });

    revealElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const services = [
    {
      title: 'Servicios de Seguridad Industrial',
      icon: Shield,
      color: 'from-blue-600 to-blue-400',
      items: [
        'Desarrollo e implementación de programas SST (Industria General)',
        'Programas SST para construcción',
        'Instalación de sistemas de detección de incendios (NFPA 72)',
        'Capacitación de brigadas de emergencia',
        'Inspección de sistemas de supresión de incendios (NFPA 25)',
        'Planes de emergencia (NFPA 101)',
        'Coordinación de simulacros de emergencia',
        'Señalización de rutas de evacuación',
        'Supervisión de proyectos'
      ]
    },
    {
      title: 'Servicios de Ingeniería Eléctrica',
      icon: Zap,
      color: 'from-yellow-500 to-yellow-300',
      items: [
        'Programas de seguridad eléctrica',
        'Auditorías de seguridad eléctrica (NFPA 70E)',
        'Estudios de arco eléctrico',
        'Diseño de sistemas eléctricos (NFPA 70)',
        'Instalaciones residenciales e industriales',
        'Inspecciones y certificaciones eléctricas',
        'Mantenimiento y reparaciones eléctricas',
        'Instalación de paneles solares',
        'Cercas eléctricas y sistemas de alarma',
        'Instalación y mantenimiento de inversores'
      ]
    },
    {
      title: 'Capacitación en Seguridad Industrial',
      icon: Users,
      color: 'from-green-600 to-green-400',
      items: [
        'Seguridad en espacios confinados',
        'Seguridad eléctrica (NFPA 70E)',
        'Seguridad en trabajos en altura',
        'Operación de plataformas elevadas (PEMS)',
        'Permisos de riesgo crítico',
        'Capacitación en prevención de incendios y extintores',
        'Bloqueo y etiquetado (LOTO)',
        'Primeros auxilios y RCP',
        'Investigación de accidentes',
        'Manejo de químicos peligrosos',
        'Seguridad en trabajos en caliente'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container">
          <div className="scroll-reveal text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Nuestros Servicios
            </h1>
            <p className="text-xl text-gray-600">
              Soluciones integrales de seguridad industrial e ingeniería eléctrica con cumplimiento NFPA
            </p>
          </div>
        </div>
      </section>

      {/* Accent Line */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-green-600 to-yellow-500" />

      {/* Services Grid */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div
                  key={idx}
                  className="scroll-reveal bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-blue-600"
                  style={{ animationDelay: `${idx * 100}ms` } as React.CSSProperties}
                >
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${service.color} flex items-center justify-center mb-6`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <ul className="space-y-2">
                    {service.items.map((item, i) => (
                      <li key={i} className="text-gray-600 flex items-start gap-2">
                        <span className="text-green-600 font-bold mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="text-center scroll-reveal max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              ¿Necesitas Más Información?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Contáctanos para conocer cómo podemos ayudarte con tus necesidades de seguridad industrial
            </p>
            <a href="/contacto" className="btn-primary">
              Solicitar Consulta
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
