export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/serinds-logo.png" alt="SERINDS" className="h-10 w-10" />
              <span className="font-bold text-white">SERINDS</span>
            </div>
            <p className="text-sm text-gray-400">Excelencia en seguridad industrial e ingeniería eléctrica</p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/servicios" className="hover:text-white transition-colors">Seguridad Industrial</a></li>
              <li><a href="/servicios" className="hover:text-white transition-colors">Ingeniería Eléctrica</a></li>
              <li><a href="/capacitacion" className="hover:text-white transition-colors">Programas de Capacitación</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="/por-que-elegirnos" className="hover:text-white transition-colors">Acerca de Nosotros</a></li>
              <li><a href="/contacto" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Contacto</h4>
            <p className="text-sm">+829-456-8253</p>
            <p className="text-sm">@serinds.rd</p>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2026 SERINDS SRL. Todos los derechos reservados. | Excelencia en Seguridad Industrial e Ingeniería Eléctrica</p>
        </div>
      </div>
    </footer>
  );
}
