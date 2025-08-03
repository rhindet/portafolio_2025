import React from 'react';
import bancrea from '../assets/bancrea.jpg';
import congreso from '../assets/congreso.jpg';
import guitar from '../assets/guitar.jpg';
import ios from '../assets/ios.jpg';
import unideal from '../assets/unideal.jpg';
import { ExternalLink, Github, Smartphone, Globe, Brain } from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const projects = [
    {
      title: "BANCO BANCREA | CREDI-BANCREA APP",
      description: "Aplicación móvil completa para gestión bancaria con funcionalidades de transferencias, consultas de saldo, historial de transacciones y notificaciones push.",
      technologies: ["Flutter", "NestJS", "MongoDB", "Firebase", "REST API"],
      image:bancrea,
      type: "mobile",
      icon: <Smartphone className="w-6 h-6" />,
      github: "https://github.com/rhindet/",
      demo: "https://apps.apple.com/mx/app/credi-bancrea/id1639960620",
      featured: true
    },
    {
      title: "Congreso Medicina UANL",
      description: "Plataforma web para el congreso de medicina con sistema de registro, agenda interactiva, streaming de video en vivo y gestión de certificados.",
      technologies: ["Vite", "React", "MongoDB", "Node.js", "Video Streaming", "PDF Generation"],
      image: congreso,
      type: "web",
      icon: <Globe className="w-6 h-6" />,
      github: "https://github.com/rhindet/CongresoApp",
      demo: "https://congreso-app-m998.vercel.app/",
      featured: true
    },
    {
      title: "IOS Development Lab (UANL) SUSTENTABILIDAD | BANORTE",
      description: "Suite de aplicaciones móviles desarrolladas para el hackathon de sustentabilidad, incluyendo calculadora de huella de carbono y gamificación.",
      technologies: ["SwiftUI", "Flutter", "Firebase", "Core ML", "Charts"],
      image: ios,
      type: "mobile",
      icon: <Smartphone className="w-6 h-6" />,
      github: "https://github.com/rhindet/RetoBanorte",
      demo: "https://ioslab.ingenieria.unam.mx/",
      featured: false
    },
      {
      title: "UNIDEAL | DELIVERY APP",
      description: "Aplicación de comercio electrónico con carrito de compras, pasarela de pagos, gestión de inventario y panel administrativo.",
      technologies: ["Flutter", "Stripe", "Firebase", "Provider", "REST API"],
      image: unideal,
      type: "mobile",
      icon: <Smartphone className="w-6 h-6" />,
      github: "https://github.com/rhindet/Unidel-Frontend",
      demo: "https://github.com/rhindet/Unidel-Frontend",
      featured: true
    },
    {
      title: "AI Image Recognition System",
      description: "Sistema de reconocimiento de imágenes usando TensorFlow para clasificación automática de productos en retail con precisión del 94%.",
      technologies: ["Python", "TensorFlow", "OpenCV", "Flask", "Docker"],
      image: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800",
      type: "ai",
      icon: <Brain className="w-6 h-6" />,
      github: "https://github.com/rhindet/proyecto_Deteccion_imagenes_IA",
      demo: "https://github.com/rhindet/proyecto_Deteccion_imagenes_IA",
      featured: true
    },
  
    {
      title: "TIENDA DE MUSICA | GUITARLA",
      description: "Dashboard interactivo para análisis de datos empresariales con visualizaciones en tiempo real y reportes automatizados.",
      technologies: ["React", "D3.js", "Python", "PostgreSQL", "Power BI"],
      image: guitar,
      type: "web",
      icon: <Globe className="w-6 h-6" />,
      github: "https://github.com/rhindet/arrapGuitar---Guitar-Shop-Remix-",
      demo: "https://arrap-guitar-guitar-shop-next-ewbtoz5xg-rhindet.vercel.app/",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  const ProjectCard = ({ project, featured = false }: { project: typeof projects[0], featured?: boolean }) => (
    <div className={`group relative overflow-hidden rounded-xl transition-all duration-300 hover:transform hover:scale-105 ${
      darkMode ? 'bg-gray-900' : 'bg-white'
    } ${featured ? 'lg:col-span-2' : ''}`}>
      <div className="aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 left-4 right-4 flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-white/20 backdrop-blur-sm rounded-lg text-white hover:bg-white/30 transition-colors"
            >
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="text-blue-600">
            {project.icon}
          </div>
          <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            {project.title}
          </h3>
        </div>
        
        <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className={`px-3 py-1 rounded-full text-xs font-medium ${
                darkMode 
                  ? 'bg-gray-800 text-gray-300' 
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="projects" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Proyectos Destacados
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className={`text-lg max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Una selección de mis trabajos más relevantes que demuestran mis habilidades 
            en desarrollo móvil, backend y soluciones de inteligencia artificial
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h3 className={`text-2xl font-semibold mb-8 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Proyectos Principales
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={index} project={project} featured={index === 0} />
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h3 className={`text-2xl font-semibold mb-8 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Otros Proyectos
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            ¿Interesado en ver más de mi trabajo?
          </p>
          <a
            href="https://github.com/rhindet"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            <Github size={20} />
            Ver todos mis repositorios
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;