import React from 'react';
import cv from "../assets/CV_LUIS_ROBERTO_CONTRERAS_PARRA_2025.pdf" 
import { ArrowDown, Download } from 'lucide-react';

interface HeroProps {
  darkMode: boolean;
}

const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className={`min-h-screen flex items-center justify-center relative ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900' 
        : 'bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-2 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Luis Roberto{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Contreras Parra
            </span>
          </h1>
             <p className={`text-xl sm:text-2xl mb-2 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
              (23 años)
            </p>

          <p className={`text-xl sm:text-2xl mb-4 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Mobile Developer & Backend Engineer
          </p>
          
          <p className={`text-lg sm:text-xl mb-8 max-w-3xl mx-auto leading-relaxed ${
            darkMode ? 'text-gray-400' : 'text-gray-700'
          }`}>
            Especializado en <span className="font-semibold text-blue-600">Flutter</span>, {' '}
            <span className="font-semibold text-blue-600">iOS</span>, {' '}
             <span className="font-semibold text-blue-600">Kotlin</span>, {' '}
            <span className="font-semibold text-blue-600">Node.js</span> e {' '}
            <span className="font-semibold text-purple-600">Inteligencia Artificial</span>. 
            Creando aplicaciones móviles y soluciones backend de alta calidad con diseño limpio y experiencia excepcional.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button
              onClick={scrollToAbout}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Conoce más sobre mí
            </button>
            
            <a
             href={cv}
              download
              className={`flex items-center gap-2 px-8 py-3 rounded-lg font-medium border-2 transition-all duration-300 ${
                darkMode 
                  ? 'border-gray-600 text-gray-300 hover:border-blue-500 hover:text-blue-400' 
                  : 'border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600'
              }`}
            >
              <Download size={20} />
              Descargar CV
            </a>
          </div>

          <div className="flex justify-center space-x-8 text-sm">
            <div className="text-center">
              <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>3+</p>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Años de experiencia</p>
            </div>
            <div className="text-center">
              <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>15+</p>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Proyectos completados</p>
            </div>
            <div className="text-center">
              <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>5+</p>
              <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Tecnologías dominadas</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}
      >
        <ArrowDown size={24} />
      </button>
    </section>
  );
};

export default Hero;