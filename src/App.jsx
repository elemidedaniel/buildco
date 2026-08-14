import React, { useState, useEffect } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'projects', 'contact'];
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

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
      title: "Skyline Tower",
      description: "42-story luxury residential complex in downtown",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Harbor Bridge",
      description: "Modern infrastructure connecting two districts",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    },
    {
      title: "Tech Campus",
      description: "State-of-the-art corporate headquarters",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    },
    {
      title: "Green Valley Mall",
      description: "Eco-friendly commercial development",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
    },
    {
      title: "Metro Station",
      description: "Underground transit hub renovation",
      image: "https://images.unsplash.com/photo-1556695736-d287caebc48e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWV0cm8lMjBzdGF0aW9ufGVufDB8fDB8fHww",
    },
    {
      title: "Riverside Resort",
      description: "Premium hospitality destination",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}


      {/* REDESIGNED HERO SECTION */}
      <section id="home" className="relative min-h-screen pt-20">
        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
          {/* Left Content */}
          <div className="relative bg-white flex items-center px-6 lg:px-12 xl:px-20 py-20 lg:py-0 order-2 lg:order-1">
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-3 px-4 py-2 border-2 border-orange-500 mb-8">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span className="text-orange-600 font-bold text-xs tracking-[0.3em] uppercase">
                  Award-Winning Construction
                </span>
              </div>
              
              {/* Main Headline */}
              <h1 className="font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight text-black leading-[0.95] mb-8">
                WE BUILD
                <br />
                <span className="text-orange-500">THE FUTURE</span>
              </h1>
              
              {/* Description */}
              <p className="text-lg lg:text-xl text-gray-600 mb-10 leading-relaxed">
                Transform your vision into reality with 25+ years of construction
                excellence. From concept to completion, we deliver projects that
                exceed expectations.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="group relative px-10 py-5 bg-black text-white font-bold tracking-wider overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    GET FREE QUOTE
                    <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <span className="absolute inset-0 bg-orange-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                </button>
                
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-10 py-5 border-2 border-black text-black font-bold tracking-wider hover:bg-black hover:text-white transition-all duration-300"
                >
                  VIEW PROJECTS
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t-2 border-gray-200">
                {[
                  { number: '25+', label: 'Years' },
                  { number: '500+', label: 'Projects' },
                  { number: '100%', label: 'Satisfaction' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl lg:text-4xl font-black text-black mb-1">
                      {stat.number}
                    </div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/5 -z-10"></div>
          </div>

          {/* Right Image */}
          <div className="relative min-h-[400px] lg:min-h-screen order-1 lg:order-2">
            {/* Main Image */}
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1600&q=80"
              alt="Construction site"
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent lg:from-transparent"></div>
            
            {/* Floating Info Card */}
            <div className="absolute bottom-8 left-8 right-8 lg:bottom-12 lg:left-12 lg:right-auto lg:max-w-sm bg-white p-6 shadow-2xl">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-500 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-black text-lg text-black mb-2">
                    Licensed & Insured
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Fully certified with comprehensive insurance coverage for your peace of mind.
                  </p>
                </div>
              </div>
            </div>

            {/* Vertical Label */}
            <div className="hidden lg:block absolute top-1/2 right-8 -translate-y-1/2">
              <div className="transform -rotate-90 origin-center">
                <span className="text-white font-bold text-xs tracking-[0.4em] uppercase whitespace-nowrap">
                  Premium Construction
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 lg:py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative h-[400px] lg:h-[600px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80"
                alt="Construction site"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="inline-block px-4 py-2 bg-orange-500">
                  <span className="text-white font-black text-sm tracking-wider uppercase">
                    Building Excellence Since 1998
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="inline-block px-4 py-2 bg-black text-white mb-15">
                <span className="font-bold text-xs tracking-[0.3em] uppercase">
                  About BuildCo
                </span>
              </div>
              
              <h2 className="font-black text-4xl lg:text-6xl tracking-tight text-black mb-8 leading-tight">
                BUILDING THE
                <br />
                <span className="text-orange-500">FUTURE</span>
              </h2>
              
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                With over 25 years of experience, BuildCo has established itself
                as a leader in commercial and residential construction. We combine
                traditional craftsmanship with modern technology to deliver
                projects that exceed expectations.
              </p>

              {/* Highlights */}
              <div className="space-y-6">
                {[
                  {
                    title: 'Proven Experience',
                    desc: '500+ successful projects across residential, commercial, and infrastructure sectors.',
                  },
                  {
                    title: 'Quality Assurance',
                    desc: 'Industry-leading safety standards and quality control processes on every project.',
                  },
                  {
                    title: 'On-Time Delivery',
                    desc: '98% on-time completion rate with transparent communication throughout.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex gap-4 group hover:translate-x-2 transition-transform duration-300"
                  >
                    <div className="flex-shrink-0">
                      <svg
                        className="w-8 h-8 text-orange-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-xl text-black mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-24 lg:py-32 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-black text-white mb-6">
              <span className="font-bold text-xs tracking-[0.3em] uppercase">
                Our Portfolio
              </span>
            </div>
            
            <h2 className="font-black text-4xl lg:text-6xl tracking-tight text-black mb-6">
              FEATURED
              <br />
              <span className="text-orange-500">PROJECTS</span>
            </h2>
            
            <p className="text-lg lg:text-xl text-gray-700 max-w-2xl mx-auto">
              Explore our recent work across commercial, residential, and
              infrastructure projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group bg-white overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                <div className="p-6">
                  <h3 className="font-black text-2xl text-black mb-3 group-hover:text-orange-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <button className="mt-6 flex items-center gap-2 font-bold text-orange-500 hover:text-orange-600 transition-colors group-hover:gap-4">
                    <span className="text-sm tracking-wider uppercase">View Project</span>
                    <svg
                      className="w-5 h-5 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-24 lg:py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-black text-white mb-6">
              <span className="font-bold text-xs tracking-[0.3em] uppercase">
                Get In Touch
              </span>
            </div>
            
            <h2 className="font-black text-4xl lg:text-6xl tracking-tight text-black mb-6">
              START YOUR
              <br />
              <span className="text-orange-500">PROJECT TODAY</span>
            </h2>
            
            <p className="text-lg lg:text-xl text-gray-700 max-w-2xl mx-auto">
              Ready to bring your vision to life? Get in touch for a free
              consultation and quote.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                ),
                title: 'Phone',
                content: '+1 (555) 123-4567',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                title: 'Email',
                content: 'info@buildco.com',
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: 'Office',
                content: '123 Builder St, NY 10001',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-6 border-2 border-gray-200 hover:border-orange-500 transition-colors duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-500 text-white mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg text-black mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.content}</p>
              </div>
            ))}
          </div>

          <form className="bg-gray-50 p-8 lg:p-12 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-black mb-3 tracking-wider uppercase">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-6 py-4 border-2 border-gray-300 focus:border-orange-500 focus:outline-none transition-colors text-lg"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-black mb-3 tracking-wider uppercase">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-6 py-4 border-2 border-gray-300 focus:border-orange-500 focus:outline-none transition-colors text-lg"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-bold text-black mb-3 tracking-wider uppercase">
                Project Details *
              </label>
              <textarea
                required
                rows={6}
                className="w-full px-6 py-4 border-2 border-gray-300 focus:border-orange-500 focus:outline-none transition-colors resize-none text-lg"
                placeholder="Tell us about your project..."
              />
            </div>
            
            <button
              type="submit"
              className="w-full md:w-auto px-12 py-5 bg-black text-white font-bold text-lg tracking-wider hover:bg-orange-500 transition-all duration-300 hover:shadow-xl"
            >
              SEND MESSAGE
            </button>
          </form>
        </div>
      </section>

      {/* ENHANCED FOOTER */}
      <footer className="bg-black text-white">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="text-3xl font-black mb-4">
                BUILD<span className="text-orange-500">CO</span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Building excellence since 1998. Your trusted partner for
                construction projects that stand the test of time.
              </p>
              {/* Social Links */}
              <div className="flex gap-4">
                {[
                  { name: 'Facebook', icon: 'F' },
                  { name: 'Twitter', icon: 'T' },
                  { name: 'LinkedIn', icon: 'in' },
                  { name: 'Instagram', icon: 'I' },
                ].map((social) => (
                  <button
                    key={social.name}
                    className="w-10 h-10 border-2 border-gray-700 hover:border-orange-500 hover:bg-orange-500 transition-all duration-300 flex items-center justify-center group"
                    aria-label={social.name}
                  >
                    <span className="text-xs font-bold text-gray-400 group-hover:text-white">
                      {social.icon}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-black text-lg mb-6 text-white">Quick Links</h3>
              <ul className="space-y-3">
                {['Home', 'About', 'Projects', 'Services', 'Contact', 'Careers'].map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="text-gray-400 hover:text-orange-500 transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-0 group-hover:w-4 h-px bg-orange-500 transition-all duration-300"></span>
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-black text-lg mb-6 text-white">Our Services</h3>
              <ul className="space-y-3">
                {[
                  'Commercial Construction',
                  'Residential Projects',
                  'Infrastructure Development',
                  'Renovations & Remodeling',
                  'Project Management',
                  'Consulting Services',
                ].map((service) => (
         <li key={service}>
  <a
    href="#"
    className="text-gray-400 hover:text-orange-500 transition-colors text-sm flex items-center gap-2 group"
  >
    <span className="w-0 group-hover:w-4 h-px bg-orange-500 transition-all duration-300"></span>
    {service}
  </a>
</li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-black text-lg mb-6 text-white">Contact Info</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-orange-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="text-gray-400 text-sm">123 Builder Street</p>
                    <p className="text-gray-400 text-sm">New York, NY 10001</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+15551234567" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                    +1 (555) 123-4567
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-orange-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:info@buildco.com" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">
                    info@buildco.com
                  </a>
                </li>
              </ul>

              {/* Newsletter */}
              <div className="mt-8">
                <h4 className="font-bold text-white text-sm mb-3 uppercase tracking-wider">
                  Newsletter
                </h4>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-4 py-2 bg-gray-900 border border-gray-800 focus:border-orange-500 focus:outline-none text-sm text-white placeholder-gray-600"
                  />
                  <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 transition-colors">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-900">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
              <p>© {new Date().getFullYear()} BuildCo Construction. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-orange-500 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-orange-500 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-orange-500 transition-colors">Sitemap</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}