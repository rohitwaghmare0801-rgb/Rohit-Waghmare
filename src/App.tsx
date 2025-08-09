import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, ChevronDown, Code, Briefcase, GraduationCap, Award, Users, Presentation as PresentationChart, FileText, Target, Building, Calendar, Download, Star, Quote, Heart, BookOpen, Zap } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'portfolio', 'experience', 'testimonials', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const services = [
    {
      icon: <PresentationChart className="w-8 h-8" />,
      title: 'Presales & Solution Architecture',
      description: 'Designing comprehensive BFSI solutions that align with client requirements and business objectives.'
    },
    {
      icon: <FileText className="w-8 h-8" />,
      title: 'Proposal Writing & Management',
      description: 'Crafting compelling proposals and managing end-to-end proposal processes for complex projects.'
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Technical Presentations',
      description: 'Delivering impactful technical presentations to stakeholders and decision-makers.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Business Development',
      description: 'Building strong stakeholder relationships and driving business growth through strategic engagement.'
    }
  ];

  const portfolio = [
    {
      title: 'BFSI Solution Proposal',
      subtitle: 'Mid-size Bank Digital Transformation',
      description: 'Comprehensive digital banking solution proposal including core banking modernization and customer experience enhancement.',
      image: 'https://images.pexels.com/photos/259200/pexels-photo-259200.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Banking Solutions'
    },
    {
      title: 'Government Proposal',
      subtitle: 'Infojini - Public Sector Initiative',
      description: 'Large-scale government digitization proposal focusing on citizen services and administrative efficiency.',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'Government Solutions'
    },
    {
      title: 'Automation QA Proposal',
      subtitle: 'Yethi Consulting - Quality Assurance',
      description: 'Comprehensive test automation framework proposal for enterprise-level quality assurance processes.',
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'QA Solutions'
    }
  ];

  const experiences = [
    {
      company: 'Yethi Consulting',
      role: 'Solution Architect - Presales',
      period: 'April 2025 - Present',
      description: 'Leading presales initiatives and solution architecture for BFSI domain clients.',
      current: true
    },
    {
      company: 'Rang Technologies',
      role: 'Technical Consultant',
      period: 'Nov 2024 - Mar 2025',
      description: 'Provided technical consulting services and solution design for enterprise clients.',
      current: false
    },
    {
      company: 'Infojini Inc',
      role: 'Business Analyst',
      period: 'Sept 2022 - Oct 2024',
      description: 'Analyzed business requirements and designed technical solutions for government and enterprise projects.',
      current: false
    },
    {
      company: 'Humanware',
      role: 'Intern',
      period: 'May 2022 - July 2022',
      description: 'Gained hands-on experience in software development and project management.',
      current: false
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Project Manager',
      company: 'TechCorp Solutions',
      content: 'Rohit is truly one guy to work with. Thanks a lot for helping and I had all my timely business work with him.',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Arjun Patel',
      role: 'Technical Manager',
      company: 'FinTech Innovations',
      content: 'Great experience, highly recommend him. Worked through all the questions with me and was very timely in his communications.',
      avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
      name: 'Sneha Reddy',
      role: 'Business Manager',
      company: 'Digital Solutions Ltd',
      content: 'All is timely done to work with him. He is extremely responsive and always returns his work in a timely manner. Great to work with.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex justify-between items-center py-4">
            <div className="text-xl font-bold text-white">
              ROHIT WAGHMARE
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-6 xl:space-x-8">
              {['Home', 'About Me', 'Services', 'Portfolio', 'Experience', 'Testimonials', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item === 'About Me' ? 'about' : item === 'Services' ? 'services' : item.toLowerCase())}
                  className={`text-sm font-medium transition-colors duration-200 whitespace-nowrap ${
                    activeSection === (item === 'About Me' ? 'about' : item === 'Services' ? 'services' : item.toLowerCase())
                      ? 'text-green-400'
                      : 'text-gray-300 hover:text-green-400'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollToSection('contact')}
              className="hidden lg:block bg-green-500 text-white px-4 py-2 xl:px-6 rounded-full font-medium hover:bg-green-600 transition-colors duration-200 text-sm"
            >
              Contact Me
            </button>

            {/* Mobile menu button */}
            <button
              className="lg:hidden text-white p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-800 bg-gray-900">
              {['Home', 'About Me', 'Services', 'Portfolio', 'Experience', 'Testimonials', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item === 'About Me' ? 'about' : item === 'Services' ? 'services' : item.toLowerCase())}
                  className="block w-full text-left py-3 px-4 text-gray-300 hover:text-green-400 hover:bg-gray-800 transition-all duration-200 rounded-lg mx-2"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="text-center lg:text-left order-2 lg:order-1">
              <p className="text-green-400 font-medium mb-4">HELLO, I AM</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                ROHIT WAGHMARE
              </h1>
              <p className="text-lg sm:text-xl text-green-400 font-medium mb-6">
                Solution Architect - Presales | He/Him
              </p>
              <p className="text-gray-300 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Crafting innovative BFSI solutions that deliver impact. From Thane, Maharashtra, India. 
                I specialize in presales, solution architecture, and building strong client relationships 
                in the banking and financial services domain.
              </p>
              
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-green-500 text-white px-6 sm:px-8 py-3 rounded-full font-medium hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Contact Me
              </button>
            </div>

            <div className="flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="relative">
                <div className="w-64 h-64 sm:w-80 sm:h-80 bg-green-500 rounded-full flex items-center justify-center">
                  <img
                    src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400"
                    alt="Rohit Waghmare"
                    className="w-56 h-56 sm:w-72 sm:h-72 rounded-full object-cover border-4 border-gray-900"
                  />
                </div>
                
                {/* Stats */}
                <div className="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 sm:space-x-4">
                  <div className="bg-gray-800 border border-gray-700 px-3 sm:px-6 py-2 sm:py-3 rounded-full text-center">
                    <div className="text-lg sm:text-2xl font-bold text-white">1,431+</div>
                    <div className="text-xs sm:text-sm text-gray-400">Followers</div>
                  </div>
                  <div className="bg-gray-800 border border-gray-700 px-3 sm:px-6 py-2 sm:py-3 rounded-full text-center">
                    <div className="text-lg sm:text-2xl font-bold text-white">500+</div>
                    <div className="text-xs sm:text-sm text-gray-400">Connections</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden sm:block">
            <ChevronDown size={32} className="text-gray-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 sm:mb-16">About Me</h2>
            
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="text-left">
                <p className="text-gray-300 mb-6 leading-relaxed">
                  As a Solution Architect specializing in presales for the BFSI domain, I bridge the gap 
                  between complex technical solutions and business requirements. My expertise lies in 
                  understanding client needs and crafting innovative solutions that drive digital transformation.
                </p>
                <p className="text-gray-300 mb-8 leading-relaxed">
                  Currently pursuing my MCA from the University of Mumbai while working full-time, 
                  I believe in continuous learning and staying ahead of industry trends. My approach 
                  combines technical excellence with a deep understanding of business impact.
                </p>

                <div className="grid grid-cols-2 gap-4 sm:gap-6">
                  <div className="text-center">
                    <Heart className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-white mb-1 text-sm sm:text-base">Client-Centered</h4>
                    <p className="text-xs sm:text-sm text-gray-400">Approach</p>
                  </div>
                  <div className="text-center">
                    <BookOpen className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-white mb-1 text-sm sm:text-base">Continuous</h4>
                    <p className="text-xs sm:text-sm text-gray-400">Learning</p>
                  </div>
                  <div className="text-center">
                    <Users className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-white mb-1 text-sm sm:text-base">Social</h4>
                    <p className="text-xs sm:text-sm text-gray-400">Impact</p>
                  </div>
                  <div className="text-center">
                    <Zap className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <h4 className="font-semibold text-white mb-1 text-sm sm:text-base">Technical</h4>
                    <p className="text-xs sm:text-sm text-gray-400">Excellence</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900 p-6 sm:p-8 rounded-2xl border border-gray-700">
                <h4 className="text-lg sm:text-xl font-semibold text-white mb-6">Education & Certifications</h4>
                
                <div className="space-y-6">
                  <div>
                    <h5 className="font-semibold text-green-400 mb-2">Education</h5>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <GraduationCap size={18} className="text-gray-400" />
                        <span className="text-gray-300 text-sm sm:text-base">MCA - University of Mumbai (2023-2025)</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Code size={18} className="text-gray-400" />
                        <span className="text-gray-300 text-sm sm:text-base">UX/UI Design - Freelancers Academy</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Code size={18} className="text-gray-400" />
                        <span className="text-gray-300 text-sm sm:text-base">MERN Stack - CS2020-2414</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="font-semibold text-green-400 mb-2">Certifications</h5>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3">
                        <Award size={18} className="text-gray-400" />
                        <span className="text-gray-300 text-sm sm:text-base">IBM Generative AI Fundamentals</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Award size={18} className="text-gray-400" />
                        <span className="text-gray-300 text-sm sm:text-base">AI Basics Certification</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-semibold text-green-400 mb-2">Volunteer Work</h5>
                    <div className="flex items-center space-x-3">
                      <Heart size={18} className="text-gray-400" />
                      <div>
                        <span className="text-gray-300 text-sm sm:text-base">Children Of God Foundation</span>
                        <p className="text-sm text-gray-400">(2019-2021) Street child education & rehabilitation</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What I Do Section */}
      <section id="services" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">WHAT I DO</h2>
              <p className="text-gray-400">My Services</p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-gray-800 p-6 sm:p-8 rounded-2xl border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 group">
                  <div className="text-green-400 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6 text-sm sm:text-base">{service.description}</p>
                  <button className="text-green-400 hover:text-green-300 font-medium transition-colors duration-200 flex items-center space-x-2">
                    <span>Say Hello</span>
                    <ExternalLink size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">PORTFOLIO</h2>
              <p className="text-gray-400">My Projects</p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {portfolio.map((project, index) => (
                <div key={index} className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 group">
                  <div className="h-40 sm:h-48 bg-gradient-to-br from-green-400 to-blue-500 relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">{project.title}</h3>
                    <p className="text-green-400 text-sm font-medium mb-3">{project.subtitle}</p>
                    <p className="text-gray-400 leading-relaxed mb-6 text-sm sm:text-base">{project.description}</p>
                    
                    <button className="text-green-400 hover:text-green-300 font-medium transition-colors duration-200 flex items-center space-x-2">
                      <span>See Project</span>
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-12 sm:mb-16">Experience</h2>
            
            <div className="space-y-6 sm:space-y-8">
              {experiences.map((experience, index) => (
                <div key={index} className="bg-gray-800 p-6 sm:p-8 rounded-2xl border border-gray-700 hover:border-green-500 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-white">{experience.role}</h3>
                      <p className="text-green-400 font-medium">{experience.company}</p>
                    </div>
                    <div className="mt-2 sm:mt-0 flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        experience.current 
                          ? 'bg-green-500 text-white' 
                          : 'bg-gray-700 text-gray-300'
                      }`}>
                        {experience.period}
                      </span>
                      {experience.current && (
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm sm:text-base">{experience.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">TESTIMONIALS</h2>
              <p className="text-gray-400">What my colleagues say about me</p>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gray-900 p-6 sm:p-8 rounded-2xl border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2">
                  <Quote className="w-8 h-8 text-green-400 mb-6" />
                  <p className="text-gray-300 leading-relaxed mb-6 text-sm sm:text-base">"{testimonial.content}"</p>
                  
                  <div className="flex items-center space-x-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-white">{testimonial.name}</h4>
                      <p className="text-sm text-gray-400">{testimonial.role}</p>
                      <p className="text-sm text-green-400">{testimonial.company}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">CONTACT</h2>
            <p className="text-gray-400 mb-12 sm:mb-16">Are You Looking For Your Solution Architect? I am here 😊</p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 sm:mb-16">
              <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Rohit Waghmare</h3>
                <p className="text-gray-400 mb-2">Solution Architect - Presales</p>
                <p className="text-green-400">Yethi Consulting</p>
              </div>
              
              <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Briefcase className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Freelance</h3>
                <p className="text-gray-400 mb-2">Available Right Now</p>
                <p className="text-green-400 text-sm sm:text-base break-all">rohitwaghmare@gmail.com</p>
              </div>
              
              <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 sm:col-span-2 lg:col-span-1">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">Email</h3>
                <p className="text-gray-400 mb-2">Get in touch</p>
                <p className="text-green-400 text-sm sm:text-base break-all">rohitwaghmare@gmail.com</p>
              </div>
            </div>

            <div className="bg-gray-800 p-6 sm:p-8 rounded-2xl border border-gray-700 max-w-2xl mx-auto">
              <h3 className="text-xl sm:text-2xl font-semibold text-white mb-6">Let's work together</h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors duration-200 text-white placeholder-gray-400 text-sm sm:text-base"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors duration-200 text-white placeholder-gray-400 text-sm sm:text-base"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors duration-200 text-white placeholder-gray-400 text-sm sm:text-base"
                />
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors duration-200 text-white placeholder-gray-400 text-sm sm:text-base resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-green-500 text-white py-3 rounded-lg font-medium hover:bg-green-600 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © All Rights Reserved 2024 - Rohit Waghmare
              </p>
            </div>
            
            <div className="flex space-x-4 sm:space-x-6">
              <a 
                href="https://www.linkedin.com/in/rohit-waghmare-742706172/" 
                className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors duration-200"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href="mailto:rohitwaghmare@gmail.com" 
                className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors duration-200"
              >
                <Mail size={18} />
              </a>
              <a 
                href="https://github.com" 
                className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors duration-200"
              >
                <Github size={18} />
              </a>
              <a 
                href="tel:+919876543210" 
                className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors duration-200"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;