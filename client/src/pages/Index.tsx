import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Index() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663247475303/6a9EyvTdFvcMH6QnXDCdAg/hero-industrial-safety-QZBZsKQuEL9e2ckzZjpW8G.webp)',
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        />
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="scroll-reveal">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Seguridad Industrial &<br />
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-yellow-500 bg-clip-text text-transparent">Ingeniería Eléctrica</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Soluciones profesionales en sistemas de seguridad industrial, protección contra incendios, ingeniería eléctrica y capacitación especializada en seguridad.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/contacto" className="btn-primary text-center">Contactanos</a>
                <a href="/servicios" className="btn-outline text-center">Ver Servicios</a>
              </div>
            </div>

            {/* Right: Floating Elements */}
            <div className="hidden md:block relative h-96">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-blue-500/20 to-green-500/20 rounded-full blur-3xl float-animation" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-yellow-500/20 to-red-500/20 rounded-full blur-3xl float-animation" style={{ animationDelay: '1s' } as React.CSSProperties} />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="text-blue-600" size={32} />
        </div>
      </section>

      {/* Accent Line */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-green-600 to-yellow-500" />

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Nuestras Soluciones</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Servicios integrales de seguridad industrial y ingeniería eléctrica
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Seguridad Industrial',
                desc: 'Programas de SST, sistemas de detección de incendios, brigadas de emergencia y más',
                icon: '🛡️'
              },
              {
                title: 'Ingeniería Eléctrica',
                desc: 'Auditorías de seguridad, diseño de sistemas, instalaciones residenciales e industriales',
                icon: '⚡'
              },
              {
                title: 'Capacitación Profesional',
                desc: 'Entrenamientos especializados en seguridad, espacios confinados, trabajos en altura',
                icon: '👥'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="scroll-reveal bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 border-l-4 border-blue-600"
                style={{ animationDelay: `${idx * 100}ms` } as React.CSSProperties}
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="/servicios" className="btn-primary">
              Explorar Todos los Servicios
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663247475303/6a9EyvTdFvcMH6QnXDCdAg/cta-gradient-background-42rdYhJoij5UzjRAzgmopd.webp)'
          }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="container relative z-10">
          <div className="text-center scroll-reveal max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Protege tu Equipo de Trabajo
            </h2>
            <p className="text-xl text-gray-100 mb-8">
              Con soluciones de seguridad industrial certificadas que cumplen con los más altos estándares
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contacto" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 hover:shadow-lg text-center">
                Contactanos
              </a>
              <a href="/por-que-elegirnos" className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white/10 transition-all duration-300 text-center">
                Conoce Más
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
