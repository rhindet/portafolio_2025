import React from 'react';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      href: "https://github.com/rhindet",
      label: "GitHub"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      href: "https://www.linkedin.com/in/luis-roberto-contreras-parra-882663186/",
      label: "LinkedIn"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      href: "mailto:luisrcparra@gmail.com",
      label: "Email"
    }
  ];

  const quickLinks = [
    { label: "Sobre mí", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Proyectos", href: "#projects" },
    { label: "Educación", href: "#education" },
    { label: "Contacto", href: "#contact" }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className={`py-12 border-t ${
      darkMode 
        ? 'bg-gray-900 border-gray-800' 
        : 'bg-gray-50 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Personal Info */}
          <div>
            <h3 className={`text-xl font-bold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Luis Roberto Contreras
            </h3>
            <p className={`mb-4 ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Mobile Developer & Backend Engineer especializado en Flutter, iOS, Node.js e IA. 
              Creando soluciones tecnológicas innovadoras desde Monterrey, México.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`p-2 rounded-lg transition-all duration-300 hover:transform hover:scale-110 ${
                    darkMode 
                      ? 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white' 
                      : 'bg-gray-200 text-gray-600 hover:bg-gray-300 hover:text-gray-900'
                  }`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Enlaces Rápidos
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className={`transition-colors hover:text-blue-600 ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className={`text-lg font-semibold mb-4 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Contacto
            </h3>
            <div className={`space-y-2 ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              <p>📧 luisrcparra@gmail.com</p>
              <p>📱 +52 (81) 1234-5678</p>
              <p>📍 Monterrey, Nuevo León, México</p>
            </div>
            
            <div className="mt-4">
              <a
                href="mailto:luisrcparra@gmail.com"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300 text-sm"
              >
                <Mail size={16} />
                Contáctame
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className={`mt-12 pt-8 border-t ${
          darkMode ? 'border-gray-800' : 'border-gray-200'
        }`}>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className={`text-sm ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              © {currentYear} Luis Roberto Contreras Parra. Todos los derechos reservados.
            </p>
            
            <p className={`text-sm mt-4 md:mt-0 flex items-center gap-1 ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Hecho con <Heart className="w-4 h-4 text-red-500" fill="currentColor" /> desde Monterrey
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;