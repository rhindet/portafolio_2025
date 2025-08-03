import React from 'react';
import { GraduationCap, Award, Calendar, MapPin } from 'lucide-react';

interface EducationProps {
  darkMode: boolean;
}

const Education: React.FC<EducationProps> = ({ darkMode }) => {
  const education = [
    {
      institution: "Universidad Autónoma de Nuevo León",
      degree: "Ingeniería en Software",
      faculty: "Facultad de Ingeniería Mecánica y Eléctrica (FIME)",
      period: "2020 - 2025",
      status: "9° Semestre (En curso)",
      description: "Enfoque en desarrollo de software, ingeniería de sistemas, bases de datos y metodologías ágiles. Proyectos prácticos en desarrollo móvil y web.",
      icon: <GraduationCap className="w-6 h-6" />,
      color: "bg-blue-600"
    }
  ];

  const certifications = [
    {
      title: "Flutter & Dart Development",
      issuer: "Google Developer",
      date: "2023",
      description: "Certificación en desarrollo de aplicaciones móviles multiplataforma con Flutter",
      icon: <Award className="w-5 h-5" />,
      color: "bg-blue-500"
    },
    {
      title: "iOS Development with Swift",
      issuer: "Apple Developer Academy",
      date: "2023",
      description: "Desarrollo nativo iOS, SwiftUI, Core Data y publicación en App Store",
      icon: <Award className="w-5 h-5" />,
      color: "bg-gray-500"
    },
    {
      title: "Node.js Backend Development",
      issuer: "MongoDB University",
      date: "2022",
      description: "APIs REST, autenticación, bases de datos NoSQL y arquitectura backend",
      icon: <Award className="w-5 h-5" />,
      color: "bg-green-600"
    },
    {
      title: "Machine Learning Fundamentals",
      issuer: "TensorFlow Certificate",
      date: "2023",
      description: "Redes neuronales, procesamiento de imágenes y modelos de clasificación",
      icon: <Award className="w-5 h-5" />,
      color: "bg-orange-500"
    },
    {
      title: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2023",
      description: "Fundamentos de cloud computing, servicios AWS y arquitectura en la nube",
      icon: <Award className="w-5 h-5" />,
      color: "bg-yellow-600"
    },
    {
      title: "Agile & Scrum Methodology",
      issuer: "Scrum Alliance",
      date: "2022",
      description: "Metodologías ágiles, gestión de proyectos y trabajo en equipo",
      icon: <Award className="w-5 h-5" />,
      color: "bg-purple-600"
    }
  ];

  const courses = [
    "Análisis y Diseño de Sistemas",
    "Programación Orientada a Objetos",
    "Bases de Datos Avanzadas",
    "Desarrollo de Aplicaciones Web",
    "Inteligencia Artificial",
    "Seguridad Informática",
    "Arquitectura de Software",
    "Gestión de Proyectos"
  ];

  return (
    <section id="education" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Educación y Certificaciones
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className={`text-lg max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Mi formación académica y certificaciones profesionales que respaldan mi experiencia técnica
          </p>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className={`text-2xl font-semibold mb-8 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Formación Académica
          </h3>
          
          {education.map((edu, index) => (
            <div
              key={index}
              className={`p-8 rounded-xl transition-all duration-300 hover:transform hover:scale-105 ${
                darkMode ? 'bg-gray-900' : 'bg-white'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                <div className={`flex items-center justify-center w-16 h-16 rounded-xl ${edu.color} text-white flex-shrink-0`}>
                  {edu.icon}
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                    <div>
                      <h4 className={`text-xl font-semibold mb-2 ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {edu.degree}
                      </h4>
                      <p className={`font-medium mb-1 ${
                        darkMode ? 'text-blue-400' : 'text-blue-600'
                      }`}>
                        {edu.institution}
                      </p>
                      <p className={`text-sm ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {edu.faculty}
                      </p>
                    </div>
                    
                    <div className="flex flex-col lg:items-end mt-4 lg:mt-0">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className={`w-4 h-4 ${
                          darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`} />
                        <span className={`text-sm ${
                          darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {edu.period}
                        </span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        darkMode 
                          ? 'bg-green-900 text-green-300' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {edu.status}
                      </span>
                    </div>
                  </div>
                  
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {edu.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Relevant Courses */}
        <div className="mb-16">
          <h3 className={`text-2xl font-semibold mb-8 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Materias Relevantes
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {courses.map((course, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg text-center transition-colors ${
                  darkMode 
                    ? 'bg-gray-900 text-gray-300 hover:bg-gray-700' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span className="text-sm font-medium">{course}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className={`text-2xl font-semibold mb-8 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Certificaciones y Cursos
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl transition-all duration-300 hover:transform hover:scale-105 ${
                  darkMode ? 'bg-gray-900' : 'bg-white'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${cert.color} text-white flex-shrink-0`}>
                    {cert.icon}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className={`font-semibold mb-2 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {cert.title}
                    </h4>
                    <p className={`text-sm font-medium mb-1 ${
                      darkMode ? 'text-blue-400' : 'text-blue-600'
                    }`}>
                      {cert.issuer}
                    </p>
                    <p className={`text-sm mb-3 ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {cert.date}
                    </p>
                    <p className={`text-sm ${
                      darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {cert.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;