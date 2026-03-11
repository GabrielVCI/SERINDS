import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X, Shield, Zap, Flame, Users, Award, CheckCircle, Phone, Mail, Instagram, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * SERINDS Website - Modern Minimalist Industrial Design
 * 
 * Design Philosophy: Precision meets innovation. Every element earns its place.
 * Safety and reliability conveyed through clean design, not visual noise.
 * 
 * Color Palette:
 * - Primary Blue (#1E5A8C): Trust, professionalism, technical expertise
 * - Industrial Green (#38A30A): Safety, growth, environmental responsibility
 * - Safety Red (#E01E1E): Attention, urgency, critical safety information
 * - Warning Yellow (#F2C230): Caution, visibility, energy
 * 
 * Typography: Space Grotesk (display) + Inter (body)
 * Layout: Asymmetric, functional whitespace, geometric precision
 */

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll reveal animation trigger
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
      title: 'Industrial Safety Services',
      icon: Shield,
      color: 'from-blue-600 to-blue-400',
      items: [
        'SST programs (General Industry & Construction)',
        'Fire detection systems (NFPA 72)',
        'Emergency brigades training',
        'Fire suppression systems (NFPA 25)',
        'Emergency plans & drills (NFPA 101)',
        'Evacuation route signage',
        'Project supervision'
      ]
    },
    {
      title: 'Electrical Engineering Services',
      icon: Zap,
      color: 'from-yellow-500 to-yellow-300',
      items: [
        'Electrical safety programs',
        'Safety audits (NFPA 70E)',
        'Arc flash studies',
        'Electrical system design (NFPA 70)',
        'Residential & industrial installations',
        'Inspections & certifications',
        'Solar panel installations',
        'Inverter maintenance'
      ]
    },
    {
      title: 'Industrial Safety Training',
      icon: Users,
      color: 'from-green-600 to-green-400',
      items: [
        'Confined space safety',
        'Electrical safety (NFPA 70E)',
        'Work at heights safety',
        'Elevated platform operations (PEMS)',
        'Critical risk permits',
        'Fire prevention & extinguisher training',
        'Lockout Tagout (LOTO)',
        'First aid & CPR',
        'Accident investigation',
        'Hazardous chemicals handling'
      ]
    }
  ];

  const whyChoose = [
    { label: 'Projects Completed', value: '500+', icon: CheckCircle },
    { label: 'Years of Experience', value: '15+', icon: Award },
    { label: 'Safety Programs', value: '1000+', icon: Shield },
    { label: 'Certified Professionals', value: '50+', icon: Users }
  ];

  const trainingPrograms = [
    { name: 'Confined Space Safety', category: 'Safety' },
    { name: 'Electrical Safety (NFPA 70E)', category: 'Electrical' },
    { name: 'Work at Heights', category: 'Safety' },
    { name: 'Elevated Platform Operations', category: 'Operations' },
    { name: 'Critical Risk Permits', category: 'Safety' },
    { name: 'Fire Prevention Training', category: 'Safety' },
    { name: 'Lockout Tagout (LOTO)', category: 'Safety' },
    { name: 'First Aid & CPR', category: 'Medical' },
    { name: 'Accident Investigation', category: 'Safety' },
    { name: 'Hazardous Chemicals', category: 'Safety' },
    { name: 'Hot Work Safety', category: 'Safety' },
    { name: 'Arc Flash Studies', category: 'Electrical' }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="container flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <img src="/serinds-logo.png" alt="SERINDS" className="h-12 w-12" />
            <span className="font-['Space_Grotesk'] font-bold text-xl text-gray-900">SERINDS</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Home</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Services</a>
            <a href="#training" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Training</a>
            <a href="#why-choose" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Why Us</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
            <button className="btn-primary">Contact Us</button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top">
            <div className="container py-4 flex flex-col gap-4">
              <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium">Home</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium">Services</a>
              <a href="#training" className="text-gray-700 hover:text-blue-600 font-medium">Training</a>
              <a href="#why-choose" className="text-gray-700 hover:text-blue-600 font-medium">Why Us</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium">Contact</a>
              <button className="btn-primary w-full">Contact Us</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden">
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
                Industrial Safety &<br />
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-yellow-500 bg-clip-text text-transparent">Electrical Engineering</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Professional solutions in industrial safety systems, fire protection, electrical engineering, and specialized safety training.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary">Contact Us</button>
                <button className="btn-outline">View Services</button>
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

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive industrial safety and electrical engineering solutions tailored to your needs
            </p>
          </div>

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

      {/* Why Choose SERINDS */}
      <section id="why-choose" className="py-20 md:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663247475303/6a9EyvTdFvcMH6QnXDCdAg/why-choose-pattern-4rDCWwNmMpTyiCpB4zbbmM.webp)',
            backgroundSize: '400px 400px'
          }}
        />
        <div className="container relative z-10">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose SERINDS</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by industry leaders for our commitment to safety, expertise, and professionalism
            </p>
          </div>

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

          {/* Key Points */}
          <div className="grid md:grid-cols-2 gap-8 mt-16">
            <div className="scroll-reveal space-y-4">
                  <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">NFPA Safety Compliance</h4>
                  <p className="text-gray-600">Full compliance with NFPA standards for fire protection and safety systems</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Certified Safety Standards</h4>
                  <p className="text-gray-600">All professionals certified and trained to highest industry standards</p>
                </div>
              </div>
            </div>
            <div className="scroll-reveal space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Industrial Expertise</h4>
                  <p className="text-gray-600">15+ years of proven experience in industrial safety and engineering</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-2">Engineering Reliability</h4>
                  <p className="text-gray-600">Precision-focused approach to every project and safety solution</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Programs Section */}
      <section id="training" className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="text-center mb-16 scroll-reveal">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Training Programs</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive safety and technical training delivered by certified professionals
            </p>
          </div>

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
              Protect Your Workforce
            </h2>
            <p className="text-xl text-gray-100 mb-8">
              With certified industrial safety solutions that meet the highest standards
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all duration-300 hover:shadow-lg">
                Contact Us
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white/10 transition-all duration-300">
                Request Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-gray-50">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="scroll-reveal">
              <h2 className="text-4xl font-bold text-gray-900 mb-8">Get In Touch</h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <Phone className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                    <p className="text-gray-600">+829-456-8253</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                    <p className="text-gray-600">info@serinds.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Instagram className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Instagram</h4>
                    <p className="text-gray-600">@serinds.rd</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="text-blue-600 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Location</h4>
                    <p className="text-gray-600">Dominican Republic</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="scroll-reveal">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Company</label>
                  <input
                    type="text"
                    placeholder="Your company"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Phone</label>
                  <input
                    type="tel"
                    placeholder="Your phone number"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Message</label>
                  <textarea
                    placeholder="Your message"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-blue-600 focus:outline-none transition-colors resize-none"
                  />
                </div>
                <button className="btn-primary w-full">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/serinds-logo.png" alt="SERINDS" className="h-10 w-10" />
                <span className="font-bold text-white">SERINDS</span>
              </div>
              <p className="text-sm text-gray-400">Industrial safety and electrical engineering excellence</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="hover:text-white transition-colors">Industrial Safety</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Electrical Engineering</a></li>
                <li><a href="#training" className="hover:text-white transition-colors">Training Programs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#why-choose" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <p className="text-sm">+829-456-8253</p>
              <p className="text-sm">@serinds.rd</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2026 SERINDS SRL. All rights reserved. | Industrial Safety & Electrical Engineering Excellence</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
