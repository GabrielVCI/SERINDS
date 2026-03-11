import { useEffect } from 'react';
import { CheckCircle, Award, Shield, Users } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function PorQueElegirnos() {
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

  const whyChoose = [
    { label: 'Proyectos Completados', value: '500+', icon: CheckCircle },
    { label: 'Años de Experiencia', value: '15+', icon: Award },
    { label: 'Programas de Seguridad', value: '1000+', icon: Shield },
    { label: 'Profesionales Certificados', value: '50+', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container">
          <div className="scroll-reveal text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Por Qué Elegirnos
            </h1>
            <p className="text-xl text-gray-600">
              Somos líderes en seguridad industrial con un compromiso inquebrantable con la excelencia
            </p>
          </div>
        </div>
      </section>

      {/* Accent Line */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-green-600 to-yellow-500" />

      {/* Stats Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663247475303/6a9EyvTdFvcMH6QnXDCdAg/why-choose-pattern-4rDCWwNmMpTyiCpB4zbbmM.webp)',
            backgroundSize: '400px 400px'
          }}
        />
        <div className="container relative z-10">
          <div className="grid md:grid-cols-4 gap-8">
            {whyChoose.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="scroll-reveal text-center"
                  style={{ animationDelay: `${idx * 100}ms` } as React.CSSProperties}
                >
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center">
                      <Icon className="text-white" size={32} />
                    </div>
                  </div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">{item.value}</div>
                  <p className="text-gray-600 font-medium">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Points */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="scroll-reveal space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Cumplimiento NFPA</h4>
                  <p className="text-gray-600">Cumplimiento total con estándares NFPA para sistemas de protección contra incendios y seguridad</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Estándares de Seguridad Certificados</h4>
                  <p className="text-gray-600">Todos nuestros profesionales están certificados y entrenados con los más altos estándares de la industria</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Experiencia Comprobada</h4>
                  <p className="text-gray-600">15+ años de experiencia probada en seguridad industrial y soluciones de ingeniería eléctrica</p>
                </div>
              </div>
            </div>
            <div className="scroll-reveal space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Confiabilidad en Ingeniería</h4>
                  <p className="text-gray-600">Enfoque preciso y orientado a detalles en cada proyecto y solución de seguridad</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Soluciones Personalizadas</h4>
                  <p className="text-gray-600">Adaptamos nuestros servicios a las necesidades específicas de cada cliente y sector</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Compromiso con la Excelencia</h4>
                  <p className="text-gray-600">Dedicados a proporcionar servicios de la más alta calidad que superan las expectativas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Lo que nos define como líderes en seguridad industrial
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Seguridad Primero',
                desc: 'La seguridad de tu equipo es nuestra prioridad absoluta en cada proyecto'
              },
              {
                title: 'Profesionalismo',
                desc: 'Entrega consistente de servicios de alta calidad con integridad y responsabilidad'
              },
              {
                title: 'Innovación',
                desc: 'Utilizamos las últimas tecnologías y mejores prácticas en seguridad industrial'
              },
              {
                title: 'Confiabilidad',
                desc: 'Somos un partner confiable que puedes depender para tus necesidades de seguridad'
              },
              {
                title: 'Capacitación Continua',
                desc: 'Nos mantenemos actualizados con los últimos estándares y regulaciones'
              },
              {
                title: 'Atención al Cliente',
                desc: 'Dedicados a entender y satisfacer las necesidades específicas de cada cliente'
              }
            ].map((value, idx) => (
              <div
                key={idx}
                className="scroll-reveal bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition-all duration-300"
                style={{ animationDelay: `${(idx % 3) * 100}ms` } as React.CSSProperties}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="text-center scroll-reveal max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Únete a Nuestros Clientes Satisfechos
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Descubre cómo podemos ayudarte a crear un ambiente de trabajo más seguro
            </p>
            <a href="/contacto" className="btn-primary">
              Contactanos Hoy
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
