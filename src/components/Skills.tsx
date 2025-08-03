import React from 'react';

interface SkillsProps {
  darkMode: boolean;
}

const Skills: React.FC<SkillsProps> = ({ darkMode }) => {
  const skillCategories = [
    {
      title: "Desarrollo Móvil",
      skills: [
        { name: "Flutter", level: 95, color: "bg-blue-500" },
        { name: "Swift/iOS", level: 85, color: "bg-gray-500" },
        { name: "Kotlin", level: 80, color: "bg-orange-500" },
        { name: "React Native", level: 75, color: "bg-cyan-500" },
      ]
    },
    {
      title: "Backend & APIs",
      skills: [
        { name: "Node.js", level: 90, color: "bg-green-500" },
        { name: "NestJS", level: 85, color: "bg-red-500" },
        { name: "Python", level: 80, color: "bg-yellow-500" },
        { name: "TypeScript", level: 88, color: "bg-blue-600" },
      ]
    },
    {
      title: "Bases de Datos",
      skills: [
        { name: "MongoDB", level: 85, color: "bg-green-600" },
        { name: "PostgreSQL", level: 80, color: "bg-blue-700" },
        { name: "Firebase", level: 85, color: "bg-orange-600" },
        { name: "SQLite", level: 75, color: "bg-gray-600" },
      ]
    },
    {
      title: "DevOps & Cloud",
      skills: [
        { name: "Docker", level: 75, color: "bg-blue-400" },
        { name: "AWS", level: 70, color: "bg-orange-400" },
        { name: "Git", level: 90, color: "bg-red-600" },
        { name: "Linux", level: 75, color: "bg-yellow-600" },
      ]
    },
    {
      title: "IA & Análisis",
      skills: [
        { name: "TensorFlow", level: 70, color: "bg-orange-500" },
        { name: "Power BI", level: 80, color: "bg-yellow-500" },
        { name: "Pandas", level: 75, color: "bg-purple-500" },
        { name: "OpenAI API", level: 85, color: "bg-green-500" },
      ]
    },
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 85, color: "bg-cyan-400" },
        { name: "Vue.js", level: 75, color: "bg-green-400" },
        { name: "Tailwind CSS", level: 90, color: "bg-teal-500" },
        { name: "Vite", level: 80, color: "bg-purple-600" },
      ]
    }
  ];

  return (
    <section id="skills" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-3xl sm:text-4xl font-bold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Skills Técnicos
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className={`text-lg max-w-3xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Tecnologías y herramientas que domino para crear soluciones completas y escalables
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className={`p-6 rounded-xl transition-all duration-300 hover:transform hover:scale-105 ${
                darkMode 
                  ? 'bg-gray-900 hover:bg-gray-700' 
                  : 'bg-white hover:shadow-lg'
              }`}
            >
              <h3 className={`text-xl font-semibold mb-6 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className={`font-medium ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {skill.name}
                      </span>
                      <span className={`text-sm ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className={`h-2 rounded-full ${
                      darkMode ? 'bg-gray-700' : 'bg-gray-200'
                    }`}>
                      <div
                        className={`h-2 rounded-full ${skill.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional tools and technologies */}
        <div className="mt-16 text-center">
          <h3 className={`text-xl font-semibold mb-6 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Otras herramientas y tecnologías
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Figma', 'Adobe XD', 'Postman', 'VS Code', 'Xcode', 'Android Studio',
              'Jira', 'Trello', 'Slack', 'Notion', 'GraphQL', 'REST APIs'
            ].map((tool, index) => (
              <span
                key={index}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  darkMode 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;