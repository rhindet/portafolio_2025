import React from 'react';
import { Code, Smartphone, Brain, Server } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const About: React.FC<AboutProps> = ({ darkMode }) => {
  const features = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Desarrollo Móvil",
      description: "Especializado en Flutter, iOS nativo con Swift y aplicaciones multiplataforma"
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: "Backend Engineering",
      description: "APIs robustas con Node.js, NestJS y bases de datos MongoDB y PostgreSQL"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Inteligencia Artificial",
      description: "Implementación de soluciones de ML con Python, TensorFlow y análisis de datos"
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Desarrollo Full Stack",
      description: "Soluciones completas desde el frontend hasta la infraestructura en la nube"
    }
  ];

  return (
    <section id="about" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Sobre mí
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className={`text-lg leading-relaxed space-y-6 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              <p>
                <span className="font-semibold text-blue-600">Hola, soy Luis Roberto Contreras Parra</span>, 
                un desarrollador de software de 22 años apasionado por crear soluciones tecnológicas 
                innovadoras y de alta calidad.
              </p>
              
              <p>
                Como <span className="font-semibold">Mobile Developer & Backend Engineer</span>, 
                me especializo en el desarrollo de aplicaciones móviles nativas y multiplataforma, 
                así como en la construcción de sistemas backend robustos y escalables.
              </p>
              
              <p>
                Mi enfoque se centra en la <span className="font-semibold text-purple-600">calidad del código</span>, 
                el <span className="font-semibold text-purple-600">diseño limpio</span> y la 
                <span className="font-semibold text-purple-600"> experiencia de usuario excepcional</span>. 
                Siempre busco las mejores prácticas y tecnologías más actuales para entregar 
                productos que realmente marquen la diferencia.
              </p>

              <p>
                Actualmente curso el 9° semestre de <span className="font-semibold">Ingeniería en Software</span> 
                en la FIME UANL y tengo experiencia práctica en proyectos reales con empresas 
                y organizaciones universitarias.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl transition-all duration-300 hover:transform hover:scale-105 ${
                  darkMode 
                    ? 'bg-gray-800 hover:bg-gray-700' 
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className="text-blue-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {feature.title}
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;