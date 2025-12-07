import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ExternalLink, Code, Smartphone, Server, Menu, X, ChevronDown, Award, Briefcase, Calendar } from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "Step Tracker App",
      category: "Mobile Development",
      type: "Flutter",
      status: "Close Testing",
      year: "2025",
      description: "A comprehensive fitness companion that leverages device sensors to track daily activity, providing users with real-time insights into their health journey.",
      longDescription: "Built from the ground up using Flutter, this app demonstrates proficiency in mobile development, sensor integration, and data visualization. The app intelligently manages battery consumption while maintaining accurate step tracking throughout the day.",
      tech: ["Flutter", "Dart", "Provider", "SQflite", "Pedometer API", "Charts", "WorkManager"],
      highlights: [
        "Real-time step counting with 95%+ accuracy",
        "Interactive charts showing daily/weekly/monthly trends",
        "Calorie estimation based on user metrics",
        "Optimized battery usage via foreground services",
        "Offline-first architecture with local persistence"
      ],
      metrics: ["5K+ lines of code", "10+ screens", "Background processing"],
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Muslim Prayer Time App",
      category: "Mobile Development",
      type: "Flutter",
      status: "Close Testing",
      year: "2025",
      description: "A feature-rich Islamic utility app providing accurate prayer schedules and spiritual tools for Muslims worldwide.",
      longDescription: "This app showcases advanced mobile capabilities including precise location services, background task scheduling, and sensor integration. Built with a focus on reliability and user experience for daily spiritual practices.",
      tech: ["Flutter", "Dart", "Adhan API", "Geolocator", "Local Notifications", "Alarm Manager", "Compass"],
      highlights: [
        "Location-based prayer times with multiple calculation methods",
        "Qibla direction using magnetometer and sensors",
        "Background notifications with Android Alarm Manager",
        "Hijri calendar with monthly view",
        "Prayer time countdown and reminders"
      ],
      metrics: ["Real-time location", "Background scheduling", "Multi-language support"],
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      title: "HelpHub",
      category: "Full-Stack Web",
      type: "React + Supabase",
      year: "2024",
      description: "A collaborative platform connecting people who need help with those who can provide assistance across various categories.",
      longDescription: "Designed and developed a complete web application featuring real-time communication, secure authentication, and intuitive user experience. Demonstrates full-stack capabilities with modern web technologies.",
      tech: ["React", "Material-UI", "Supabase", "React Router", "Axios", "Jest"],
      highlights: [
        "Real-time private messaging system",
        "Dynamic category-based help requests",
        "Secure user authentication with Supabase",
        "Responsive design with Material-UI",
        "Comprehensive test coverage"
      ],
      metrics: ["Real-time chat", "Auth system", "RESTful architecture"],
      gradient: "from-violet-500 to-purple-500"
    },
    {
      title: "NewsFeed Aggregator",
      category: "Backend System",
      type: "Node.js",
      year: "2024",
      description: "An automated data pipeline that fetches, transforms, and synchronizes news data from multiple RSS sources.",
      longDescription: "Built a serverless data aggregation system demonstrating backend development skills, automation, and efficient data processing. The system runs autonomously with scheduled tasks and version-controlled data storage.",
      tech: ["Node.js", "Axios", "xml2js", "simple-git", "node-cron"],
      highlights: [
        "Automated RSS/XML to JSON transformation",
        "Scheduled data fetching with node-cron",
        "GitHub integration for version control",
        "Efficient XML parsing and data normalization",
        "Lightweight serverless architecture"
      ],
      metrics: ["Automated pipeline", "Scheduled tasks", "Git automation"],
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Todo Mobile App",
      category: "Mobile Development",
      type: "React Native",
      year: "2023",
      description: "A cross-platform productivity application combining task management with time management techniques.",
      longDescription: "Developed using React Native and Expo, this app showcases mobile development skills with offline-first architecture, local storage, and integrated productivity features like Pomodoro timer.",
      tech: ["React Native", "Expo", "SQLite", "Context API", "Chart Kit"],
      highlights: [
        "Cross-platform iOS and Android support",
        "Integrated Pomodoro timer technique",
        "Music synchronization for focus sessions",
        "Local SQLite database for offline access",
        "Visual progress tracking with charts"
      ],
      metrics: ["Cross-platform", "Offline-first", "Data visualization"],
      gradient: "from-pink-500 to-rose-500"
    },
    {
      title: "Doctor Appointment System",
      category: "Full-Stack Web",
      type: "Rails + React",
      year: "2022",
      description: "A comprehensive medical appointment booking platform with role-based access for patients and healthcare providers.",
      longDescription: "Full-stack application demonstrating proficiency in React, Redux state management, Ruby on Rails API development, and PostgreSQL database design. Features authentication, authorization, and complex booking logic.",
      tech: ["React", "Redux", "Ruby on Rails", "PostgreSQL", "HTML5", "CSS3"],
      highlights: [
        "Role-based authentication system",
        "RESTful API with Rails backend",
        "Redux for complex state management",
        "PostgreSQL relational database design",
        "Responsive frontend design"
      ],
      metrics: ["Full-stack", "RESTful API", "State management"],
      gradient: "from-indigo-500 to-blue-500"
    }
  ];

  const skills = {
    frontend: {
      title: "Frontend Development",
      icon: Code,
      color: "blue",
      items: ["JavaScript", "React", "Redux", "Flutter", "React Native", "HTML5", "CSS3", "Material-UI", "Tailwind CSS"]
    },
    backend: {
      title: "Backend Development",
      icon: Server,
      color: "green",
      items: ["Node.js", "Express.js", "Ruby on Rails", "PostgreSQL", "SQLite", "REST APIs", "Supabase", "Authentication"]
    },
    mobile: {
      title: "Mobile & Tools",
      icon: Smartphone,
      color: "purple",
      items: ["Flutter/Dart", "React Native", "Expo", "Git/GitHub", "Jest/TDD", "Chrome Dev Tools", "Heroku", "Netlify"]
    }
  };

  const experience = {
    duration: "Sep 2021 - Present",
    projects: 6,
    technologies: 20,
    linesOfCode: "50K+"
  };

  const scrollToSection = (section) => {
    const element = document.getElementById(section);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Portfolio
            </div>
            
            <div className="hidden md:flex items-center space-x-1">
              {['home', 'about', 'skills', 'projects', 'contact'].map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize px-4 py-2 rounded-lg transition-all ${
                    activeSection === section 
                      ? 'text-blue-600 font-semibold bg-blue-50' 
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            <button 
              className="md:hidden p-2 rounded-lg hover:bg-slate-100"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden pb-4 bg-white/95 backdrop-blur-lg">
              {['home', 'about', 'skills', 'projects', 'contact'].map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left py-3 px-4 capitalize ${
                    activeSection === section 
                      ? 'text-blue-600 font-semibold bg-blue-50' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 opacity-60"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <div className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              Available for opportunities
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6">
              Full-Stack Developer
            </h1>
            <p className="text-xl sm:text-2xl text-slate-600 mb-4 max-w-3xl mx-auto">
              Crafting elegant solutions with <span className="text-blue-600 font-semibold">React</span>, 
              <span className="text-green-600 font-semibold"> Node.js</span>, and 
              <span className="text-purple-600 font-semibold"> Flutter</span>
            </p>
            <p className="text-lg text-slate-500 mb-10 max-w-2xl mx-auto">
              Passionate about building responsive, user-focused applications and collaborating with diverse teams
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105"
              >
                View My Work
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 border-2 border-slate-300 text-slate-700 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all"
              >
                Get In Touch
              </button>
            </div>

            <div className="flex justify-center gap-4">
              <a href="#" className="p-4 bg-white rounded-full shadow-md hover:shadow-xl transition-all transform hover:scale-110 hover:bg-slate-900 group">
                <Github size={24} className="text-slate-700 group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="p-4 bg-white rounded-full shadow-md hover:shadow-xl transition-all transform hover:scale-110 hover:bg-blue-600 group">
                <Linkedin size={24} className="text-slate-700 group-hover:text-white transition-colors" />
              </a>
              <a href="#" className="p-4 bg-white rounded-full shadow-md hover:shadow-xl transition-all transform hover:scale-110 hover:bg-green-600 group">
                <Mail size={24} className="text-slate-700 group-hover:text-white transition-colors" />
              </a>
            </div>

            <div className="mt-16 animate-bounce">
              <ChevronDown size={32} className="text-slate-400 mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          <div>
            <div className="text-4xl font-bold mb-2">{experience.projects}+</div>
            <div className="text-blue-100">Projects Completed</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">{experience.technologies}+</div>
            <div className="text-blue-100">Technologies</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">{experience.linesOfCode}</div>
            <div className="text-blue-100">Lines of Code</div>
          </div>
          <div>
            <div className="text-4xl font-bold mb-2">4+</div>
            <div className="text-blue-100">Years Experience</div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Building Digital Experiences That Matter
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed mb-4">
                I'm a passionate full-stack developer with a proven track record of building 
                production-ready applications across web and mobile platforms. My journey in 
                software development has equipped me with a versatile skill set spanning from 
                mobile app development to backend systems.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                I thrive in collaborative environments and am committed to writing clean, 
                maintainable code while staying current with industry best practices and emerging technologies.
              </p>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
                  <Award className="text-blue-600" size={20} />
                  <span className="text-slate-700 font-medium">Problem Solver</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-lg">
                  <Briefcase className="text-green-600" size={20} />
                  <span className="text-slate-700 font-medium">Team Player</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-purple-50 rounded-lg">
                  <Calendar className="text-purple-600" size={20} />
                  <span className="text-slate-700 font-medium">Fast Learner</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl">
              <h4 className="text-xl font-bold text-slate-900 mb-6">What I Bring</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Full-Stack Expertise</h5>
                    <p className="text-slate-600">End-to-end development from database to UI</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Mobile Development</h5>
                    <p className="text-slate-600">Native feel with cross-platform efficiency</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Modern Practices</h5>
                    <p className="text-slate-600">TDD, Git workflow, and agile methodologies</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                  <div>
                    <h5 className="font-semibold text-slate-900">User-Centric Design</h5>
                    <p className="text-slate-600">Focus on intuitive, accessible interfaces</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
            <p className="text-lg text-slate-600">Technologies I work with daily</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {Object.values(skills).map((category, idx) => {
              const Icon = category.icon;
              return (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center mb-6">
                    <div className={`p-3 bg-${category.color}-100 rounded-lg mr-4`}>
                      <Icon className={`text-${category.color}-600`} size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill, i) => (
                      <span 
                        key={i} 
                        className={`px-4 py-2 bg-${category.color}-50 text-${category.color}-700 rounded-lg font-medium hover:bg-${category.color}-100 transition-colors`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
            <p className="text-lg text-slate-600">Real-world applications built with modern technologies</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2"
                onClick={() => setSelectedProject(project)}
              >
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-500">{project.type}</p>
                    </div>
                    <ExternalLink className="text-slate-400 group-hover:text-blue-600 transition-colors" size={20} />
                  </div>
                  
                  {project.status && (
                    <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full mb-3 font-medium">
                      {project.status}
                    </span>
                  )}
                  
                  <p className="text-slate-600 mb-4 line-clamp-3">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.metrics.map((metric, i) => (
                      <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                        {metric}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map(tech => (
                      <span key={tech} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-1 text-slate-500 text-xs font-medium">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-2 bg-gradient-to-r ${selectedProject.gradient}`}></div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-2">{selectedProject.title}</h2>
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <span>{selectedProject.category}</span>
                    <span>•</span>
                    <span>{selectedProject.year}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {selectedProject.status && (
                <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-sm rounded-full mb-4 font-medium">
                  {selectedProject.status}
                </span>
              )}

              <p className="text-lg text-slate-700 mb-4">{selectedProject.description}</p>
              <p className="text-slate-600 mb-6">{selectedProject.longDescription}</p>

              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3">Key Features</h3>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
                      <span className="text-slate-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map(tech => (
                    <span key={tech} className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Let's Work Together</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600 mb-12">
            I'm actively seeking opportunities to contribute to innovative projects and grow as a developer. 
            Let's connect and build something amazing together!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <a 
              href="mailto:your.email@example.com" 
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Mail size={20} />
              Send an Email
            </a>
            <a 
              href="#" 
              className="px-8 py-4 bg-white text-slate-700 rounded-lg font-semibold hover:shadow-lg transition-all border-2 border-slate-200 hover:border-blue-600 flex items-center justify-center gap-2"
            >
              <ExternalLink size={20} />
              Download Resume
            </a>
          </div>
          <div className="flex justify-center gap-6">
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
              <Github size={28} />
            </a>
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
              <Linkedin size={28} />
            </a>
            <a href="#" className="text-slate-600 hover:text-blue-600 transition-colors">
              <Mail size={28} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Full-Stack Developer</h3>
              <p className="text-slate-400">
                Building modern web and mobile applications with passion and precision.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <div className="space-y-2">
                {['About', 'Skills', 'Projects', 'Contact'].map(link => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="block text-slate-400 hover:text-white transition-colors"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Connect</h3>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                  <Github size={20} />
                </a>
                <a href="#" className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="p-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>© 2025 Full-Stack Developer Portfolio. Built with React & Tailwind CSS.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}