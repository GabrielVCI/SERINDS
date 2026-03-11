import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Capacitacion() {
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

  const trainingPrograms = [
    { name: 'Seguridad en Espacios Confinados', category: 'Seguridad' },
    { name: 'Seguridad Eléctrica (NFPA 70E)', category: 'Eléctrica' },
    { name: 'Trabajos en Altura', category: 'Seguridad' },
    { name: 'Operación de Plataformas Elevadas (PEMS)', category: 'Operaciones' },
    { name: 'Permisos de Riesgo Crítico', category: 'Seguridad' },
    { name: 'Prevención de Incendios y Extintores', category: 'Seguridad' },
    { name: 'Bloqueo y Etiquetado (LOTO)', category: 'Seguridad' },
    { name: 'Primeros Auxilios y RCP', category: 'Médica' },
    { name: 'Investigación de Accidentes', category: 'Seguridad' },
    { name: 'Manejo de Químicos Peligrosos', category: 'Seguridad' },
    { name: 'Seguridad en Trabajos en Caliente', category: 'Seguridad' },
    { name: 'Estudios de Arco Eléctrico', category: 'Eléctrica' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container">
          <div className="scroll-reveal text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Programas de Capacitación
            </h1>
            <p className="text-xl text-gray-600">
              Entrenamientos especializados impartidos por profesionales certificados
            </p>
          </div>
        </div>
      </section>

      {/* Accent Line */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-green-600 to-yellow-500" />

      {/* Training Programs Grid */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6">
            {trainingPrograms.map((program, idx) => (
              <div
                key={idx}
                className="scroll-reveal bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:translate-y-[-4px] border-t-4 border-blue-600"
                style={{ animationDelay: `${(idx % 4) * 100}ms` } as React.CSSProperties}
              >
                <div className="inline-block px-3 py-1 bg-blue-100 text-blue-600 text-sm font-semibold rounded-full mb-3">
                  {program.category}
                </div>
                <h4 className="text-lg font-bold text-gray-900">{program.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Beneficios de Nuestros Entrenamientos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Desarrolla las habilidades necesarias para mantener un ambiente de trabajo seguro
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Certificación Profesional',
                desc: 'Obtén certificados reconocidos internacionalmente que validen tu experiencia'
              },
              {
                title: 'Instructores Expertos',
                desc: 'Aprende de profesionales con más de 15 años de experiencia en seguridad industrial'
              },
              {
                title: 'Cumplimiento Normativo',
                desc: 'Todos nuestros programas cumplen con estándares NFPA y regulaciones internacionales'
              },
              {
                title: 'Aplicación Práctica',
                desc: 'Entrenamientos prácticos y orientados a situaciones reales del sector industrial'
              }
            ].map((benefit, idx) => (
              <div
                key={idx}
                className="scroll-reveal bg-white rounded-lg p-8 shadow-md"
                style={{ animationDelay: `${idx * 100}ms` } as React.CSSProperties}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center scroll-reveal max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              ¿Listo para Capacitarte?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Contáctanos para conocer nuestros próximos programas de entrenamiento
            </p>
            <a href="/contacto" className="btn-primary">
              Solicitar Información
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
