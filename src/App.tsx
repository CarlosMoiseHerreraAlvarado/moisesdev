import { useState, useEffect } from 'react';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<'es' | 'en'>('es');

  // Text content dictionary for i18n
  const t = {
    es: {
      nav_home: '/Inicio', nav_services: '/Servicios', nav_projects: '/Proyectos', nav_contact: '/Contacto',
      status: '[ ESTADO: ACEPTANDO PROYECTOS ]',
      hero_sys: 'Sistemas', hero_rob: 'Robustos.', hero_web: 'Webs', hero_real: 'Reales.',
      hero_desc: 'No uso plantillas genéricas. Construyo sistemas a medida y páginas web que tienen alma, velocidad y que resuelven los problemas técnicos de tu negocio.',
      btn_services: 'Ejecutar_Servicios()', btn_connect: 'Conectar',
      title_services: 'Lo_que_Hago', title_projects: 'Casos_de_Estudio',
      serv1_title: 'Desarrollo Web', serv1_desc: 'Páginas rápidas, responsivas y que destacan sobre el resto. Diseño experiencias digitales (landing pages, e-commerce, portafolios) que no parecen salidas de una cadena de montaje.',
      serv2_title: 'Sistemas a Medida', serv2_desc: 'El motor detrás de tu negocio. Creo paneles de administración, CRM, y aplicaciones web complejas para que gestiones tu información sin depender de software cerrado.',
      contact_title1: '¿Iniciamos un', contact_title2: 'Proyecto?',
      contact_desc: 'Ya sea que necesites una landing page rápida, un sistema completo a medida o simplemente quieras hablar sobre tecnología. Mi bandeja de entrada siempre está abierta.',
      status_avail: 'DISPONIBLE'
    },
    en: {
      nav_home: '/Home', nav_services: '/Services', nav_projects: '/Projects', nav_contact: '/Contact',
      status: '[ STATUS: ACCEPTING PROJECTS ]',
      hero_sys: 'Robust', hero_rob: 'Systems.', hero_web: 'Real', hero_real: 'Websites.',
      hero_desc: 'I don\'t use generic templates. I build custom systems and web pages that have soul, speed, and solve the technical problems of your business.',
      btn_services: 'Run_Services()', btn_connect: 'Connect',
      title_services: 'What_I_Do', title_projects: 'Case_Studies',
      serv1_title: 'Web Development', serv1_desc: 'Fast, responsive pages that stand out. I design digital experiences (landing pages, e-commerce, portfolios) that don\'t look like they came off an assembly line.',
      serv2_title: 'Custom Systems', serv2_desc: 'The engine behind your business. I create admin panels, CRMs, and complex web apps so you can manage your data without relying on closed software.',
      contact_title1: 'Let\'s start a', contact_title2: 'Project?',
      contact_desc: 'Whether you need a quick landing page, a full custom system, or just want to talk tech. My inbox is always open.',
      status_avail: 'AVAILABLE'
    }
  };

  const text = t[lang];

  useEffect(() => {
    // Only apply custom cursor logic on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName.toLowerCase() === 'a' || target.tagName.toLowerCase() === 'button' || target.closest('a') || target.closest('button') || target.classList.contains('glitch-hover')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div className="noise-overlay"></div>
      
      {/* Custom Cursor - Hidden via CSS on touch devices */}
      <div 
        className={`fixed pointer-events-none z-[10000] mix-blend-difference transition-transform duration-75 hidden md:block ${isHovering ? 'w-8 h-8 -ml-4 -mt-4 bg-analog-accent' : 'w-4 h-4 -ml-2 -mt-2 bg-analog-text'}`}
        style={{ left: `${mousePosition.x}px`, top: `${mousePosition.y}px` }}
      ></div>

      <div className="min-h-screen p-6 md:p-12 font-sans overflow-x-hidden selection:bg-analog-accent selection:text-analog-bg">
        
        {/* Off-grid Navbar */}
        <header className="max-w-6xl mx-auto flex justify-between items-start md:items-end mb-24 relative z-50">
          <div className="border-b-4 border-analog-text pb-2 w-auto">
            <h1 className="font-mono text-xl md:text-2xl font-bold uppercase tracking-widest glitch-hover inline-block">
              <span className="text-analog-accent mr-2">&gt;</span>MoisesDev
            </h1>
            <p className="font-mono text-xs text-analog-text/60 mt-1 hidden md:block">// V.2026.1 -- SYS_ONLINE</p>
          </div>
          
          <div className="flex gap-4 items-center">
            {/* Lang Toggle */}
            <button 
              onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
              className="font-mono text-xs border border-analog-text px-2 py-1 hover:bg-analog-text hover:text-analog-bg transition-colors"
            >
              [ {lang === 'es' ? 'ES' : 'EN'} ]
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-6 font-mono text-sm">
              <a href="#about" className="hover:text-analog-accent hover:-translate-y-1 transition-transform decoration-2 underline-offset-4 hover:underline">{text.nav_home}</a>
              <a href="#services" className="hover:text-analog-accent hover:-translate-y-1 transition-transform decoration-2 underline-offset-4 hover:underline">{text.nav_services}</a>
              <a href="#projects" className="hover:text-analog-accent hover:-translate-y-1 transition-transform decoration-2 underline-offset-4 hover:underline">{text.nav_projects}</a>
              <a href="#contact" className="hover:text-analog-accent hover:-translate-y-1 transition-transform decoration-2 underline-offset-4 hover:underline">{text.nav_contact}</a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden font-mono text-analog-text border-2 border-analog-text px-3 py-1"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? '[X]' : '[MENU]'}
            </button>
          </div>
        </header>

        {/* Fullscreen Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-analog-bg z-40 flex flex-col items-center justify-center border-8 border-analog-accent">
            <div className="absolute top-4 left-4 font-mono text-xs text-analog-text/50">sys.menu_override = true</div>
            <nav className="flex flex-col gap-8 font-mono text-2xl text-center">
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-analog-accent">{text.nav_home}</a>
              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-analog-accent">{text.nav_services}</a>
              <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-analog-accent">{text.nav_projects}</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-analog-accent">{text.nav_contact}</a>
            </nav>
          </div>
        )}

        <main className="max-w-6xl mx-auto relative">
          
          {/* Background decorative element (Asymmetrical) */}
          <div className="absolute top-20 right-0 w-64 h-64 border border-analog-accent/30 rounded-full blur-3xl pointer-events-none"></div>

          {/* Hero Section */}
          <section id="about" className="mb-40 relative">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8 z-10">
                <div className="inline-block font-mono text-xs bg-analog-accent text-analog-bg font-bold px-3 py-1 mb-8 shadow-[4px_4px_0_0_#f4f4f0] -rotate-2">
                  {text.status}
                </div>
                
                <h2 className="text-5xl md:text-7xl font-bold leading-none mb-8 tracking-tighter">
                  {text.hero_sys} <span className="text-transparent" style={{ WebkitTextStroke: '1.5px var(--color-analog-text)' }}>{text.hero_rob}</span><br/>
                  {text.hero_web} <span className="text-analog-accent underline decoration-8 underline-offset-[-2px]">{text.hero_real}</span>
                </h2>
                
                <div className="border-l-2 border-dashed border-analog-text/40 pl-6 ml-2 mb-10 max-w-xl">
                  <p className="text-lg md:text-xl text-analog-text/80 font-mono">
                    {text.hero_desc}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 font-mono">
                  <a href="#services" className="glitch-hover bg-analog-text text-analog-bg px-8 py-4 font-bold text-sm uppercase tracking-widest shadow-[6px_6px_0_0_#c92a2a] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_0_#c92a2a] active:shadow-none active:translate-x-2 active:translate-y-2 text-center">
                    {text.btn_services}
                  </a>
                  <a href="#contact" className="glitch-hover border-2 border-analog-text px-8 py-4 font-bold text-sm uppercase tracking-widest hover:bg-analog-text/10 transition-colors flex items-center justify-center gap-2">
                    <span className="w-2 h-2 bg-analog-secondary rounded-full animate-pulse"></span>
                    {text.btn_connect}
                  </a>
                </div>
              </div>

              {/* Asymmetrical Terminal Window */}
              <div className="md:col-span-4 mt-12 md:mt-0 relative translate-x-4 md:-translate-x-8 translate-y-8 hidden md:block">
                <div className="border-2 border-analog-text bg-analog-bg shadow-[12px_12px_0_0_var(--color-analog-accent)] p-4 rotate-3">
                  <div className="flex gap-2 border-b-2 border-analog-text/30 pb-3 mb-3">
                    <div className="w-3 h-3 bg-analog-secondary rounded-full"></div>
                    <div className="w-3 h-3 bg-analog-accent rounded-full"></div>
                    <div className="w-3 h-3 bg-analog-text rounded-full"></div>
                  </div>
                  <div className="font-mono text-xs text-analog-accent flex flex-col gap-2">
                    <p><span className="text-analog-text">$</span> whoami</p>
                    <p className="text-analog-text/80">&gt; MoisesDev</p>
                    <p><span className="text-analog-text">$</span> get_skills</p>
                    <p className="text-analog-text/80">&gt; ["React", "DBs", "Sistemas", "UI/UX"]</p>
                    <p className="animate-pulse">_</p>
                  </div>
                </div>
              </div>
              
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="mb-32">
            <div className="flex items-center gap-4 mb-16">
              <h2 className="font-mono text-3xl font-bold uppercase tracking-widest">{text.title_services}</h2>
              <div className="h-[2px] bg-analog-text flex-grow max-w-xs"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
              {/* Service 1 */}
              <div className="border-2 border-analog-text p-8 relative -rotate-1 hover:rotate-0 transition-transform bg-analog-bg shadow-[8px_8px_0_0_var(--color-analog-text)] group">
                <div className="absolute -top-5 -right-5 w-12 h-12 bg-analog-secondary text-analog-bg font-bold font-mono flex items-center justify-center border-2 border-analog-text shadow-[4px_4px_0_0_var(--color-analog-text)] group-hover:scale-110 transition-transform">
                  01
                </div>
                <h3 className="text-2xl font-bold mb-4 font-sans tracking-tight">{text.serv1_title}</h3>
                <p className="font-mono text-sm text-analog-text/70 mb-6 leading-relaxed">
                  {text.serv1_desc}
                </p>
                <div className="flex gap-2 font-mono text-xs font-bold text-analog-accent">
                  <span className="border border-analog-accent px-2 py-1">Frontend</span>
                  <span className="border border-analog-accent px-2 py-1">React</span>
                </div>
              </div>

              {/* Service 2 */}
              <div className="border-2 border-analog-text p-8 relative translate-y-6 rotate-1 hover:rotate-0 transition-transform bg-analog-bg shadow-[8px_8px_0_0_var(--color-analog-accent)] group">
                <div className="absolute -top-5 -left-5 w-12 h-12 bg-analog-text text-analog-bg font-bold font-mono flex items-center justify-center border-2 border-analog-accent shadow-[4px_4px_0_0_var(--color-analog-accent)] group-hover:scale-110 transition-transform">
                  02
                </div>
                <h3 className="text-2xl font-bold mb-4 font-sans tracking-tight">{text.serv2_title}</h3>
                <p className="font-mono text-sm text-analog-text/70 mb-6 leading-relaxed">
                  {text.serv2_desc}
                </p>
                <div className="flex gap-2 font-mono text-xs font-bold text-analog-text">
                  <span className="border border-analog-text px-2 py-1">Backend</span>
                  <span className="border border-analog-text px-2 py-1">Arquitectura</span>
                </div>
              </div>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="mb-32">
            <div className="flex items-center gap-4 mb-16">
              <h2 className="font-mono text-3xl font-bold uppercase tracking-widest">{text.title_projects}</h2>
              <div className="h-[2px] bg-analog-text flex-grow max-w-xs"></div>
            </div>

            <div className="border-4 border-analog-text bg-analog-bg p-6 md:p-8 relative shadow-[12px_12px_0_0_var(--color-analog-accent)] hover:-translate-y-2 hover:translate-x-2 hover:shadow-[4px_4px_0_0_var(--color-analog-accent)] transition-all">
              <div className="absolute top-0 left-0 bg-analog-text text-analog-bg font-mono text-xs font-bold px-3 py-1">
                E-COMMERCE // FRONTEND
              </div>
              
              <div className="mt-6 flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-1/2 border-2 border-analog-text aspect-video bg-analog-text/5 flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[url('/mockup-floresteria1.jpg')] bg-center bg-no-repeat bg-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"></div>
                </div>
                
                <div className="w-full md:w-1/2">
                  <h3 className="text-3xl font-bold mb-4 font-sans tracking-tight">Beatriz. Floristería</h3>
                  <p className="font-mono text-sm text-analog-text/80 mb-6 leading-relaxed">
                    Plataforma digital interactiva para una floristería local. Diseñada y desarrollada para ofrecer una experiencia de usuario fluida con un enfoque total en el rendimiento, la accesibilidad y la conversión móvil.
                  </p>
                  
                  <div className="flex flex-wrap gap-2 font-mono text-xs font-bold mb-6">
                    <span className="border border-analog-secondary text-analog-secondary px-2 py-1">React</span>
                    <span className="border border-analog-secondary text-analog-secondary px-2 py-1">TypeScript</span>
                    <span className="border border-analog-secondary text-analog-secondary px-2 py-1">Tailwind CSS</span>
                    <span className="border border-analog-secondary text-analog-secondary px-2 py-1">Vite</span>
                  </div>

                  <div className="flex gap-4 font-mono text-sm font-bold">
                    <a href="https://floresteria-beatriz.vercel.app/" className="border-2 border-analog-text px-4 py-2 hover:bg-analog-text hover:text-analog-bg transition-colors flex items-center gap-2">
                      <span>[ LIVE_DEMO ]</span>
                    </a>
                    <a href="https://github.com/CarlosMoiseHerreraAlvarado/Floresteria_Beatriz" className="border-2 border-analog-text px-4 py-2 hover:bg-analog-text hover:text-analog-bg transition-colors flex items-center gap-2">
                      <span>[ GITHUB ]</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="mb-32 relative pt-6">
            <div className="flex items-center gap-4 mb-12 flex-row-reverse">
              <h2 className="font-mono text-3xl font-bold uppercase tracking-widest text-right">Tech_Stack</h2>
              <div className="h-[2px] bg-analog-text flex-grow max-w-xs"></div>
            </div>

            {/* Removed overflow-hidden to prevent clipping the absolute badge */}
            <div className="border-2 border-analog-text bg-analog-bg shadow-[8px_8px_0_0_#c92a2a] p-8 md:p-10 -rotate-1 relative">
              
              {/* Badge positioned better without being cut off */}
              <div className="absolute -top-4 left-6 bg-analog-bg border-2 border-analog-text px-4 py-1 font-mono text-sm font-bold text-analog-secondary shadow-[4px_4px_0_0_var(--color-analog-text)]">
                [ MODULOS ]
              </div>

              <div className="font-mono text-analog-text/80 mb-8 mt-2 flex items-center gap-2">
                <span className="text-analog-accent animate-pulse">█</span>
                <span className="text-sm">Iniciando escaneo de habilidades...</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                {/* Categorias */}
                <div className="border-2 border-analog-text p-5 hover:bg-analog-accent/10 hover:-translate-y-1 transition-all group bg-analog-bg">
                  <p className="text-xs font-bold text-analog-accent mb-4 border-b-2 border-analog-text/20 pb-2">/* Frontend */</p>
                  <ul className="space-y-3 font-mono text-sm text-analog-text/90">
                    <li className="flex items-center gap-2"><span className="text-analog-secondary font-bold">&gt;</span> React / TS</li>
                    <li className="flex items-center gap-2"><span className="text-analog-secondary font-bold">&gt;</span> Tailwind CSS</li>
                    <li className="flex items-center gap-2"><span className="text-analog-secondary font-bold">&gt;</span> Next.js</li>
                  </ul>
                </div>
                
                <div className="border-2 border-analog-text p-5 hover:bg-analog-secondary/10 hover:-translate-y-1 transition-all group bg-analog-bg">
                  <p className="text-xs font-bold text-analog-secondary mb-4 border-b-2 border-analog-text/20 pb-2">/* Backend */</p>
                  <ul className="space-y-3 font-mono text-sm text-analog-text/90">
                    <li className="flex items-center gap-2"><span className="text-analog-accent font-bold">&gt;</span> Node.js</li>
                    <li className="flex items-center gap-2"><span className="text-analog-accent font-bold">&gt;</span> SQL / NoSQL</li>
                    <li className="flex items-center gap-2"><span className="text-analog-accent font-bold">&gt;</span> APIs REST</li>
                  </ul>
                </div>
                
                <div className="border-2 border-analog-text p-5 hover:bg-analog-text/10 hover:-translate-y-1 transition-all group bg-analog-bg">
                  <p className="text-xs font-bold text-analog-text/60 mb-4 border-b-2 border-analog-text/20 pb-2">/* Tools */</p>
                  <ul className="space-y-3 font-mono text-sm text-analog-text/90">
                    <li className="flex items-center gap-2"><span className="text-analog-text/50 font-bold">&gt;</span> Git / GitHub</li>
                    <li className="flex items-center gap-2"><span className="text-analog-text/50 font-bold">&gt;</span> Terminal</li>
                    <li className="flex items-center gap-2"><span className="text-analog-text/50 font-bold">&gt;</span> Vite</li>
                  </ul>
                </div>
                
                <div className="border-2 border-analog-text p-5 hover:bg-analog-accent/10 hover:-translate-y-1 transition-all group bg-analog-bg">
                  <p className="text-xs font-bold text-analog-accent mb-4 border-b-2 border-analog-text/20 pb-2">/* UI / UX */</p>
                  <ul className="space-y-3 font-mono text-sm text-analog-text/90">
                    <li className="flex items-center gap-2"><span className="text-analog-secondary font-bold">&gt;</span> Figma</li>
                    <li className="flex items-center gap-2"><span className="text-analog-secondary font-bold">&gt;</span> Design Sys</li>
                    <li className="flex items-center gap-2"><span className="text-analog-secondary font-bold">&gt;</span> Responsive</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="mb-20">
            <div className="border-4 border-analog-text bg-analog-bg p-8 md:p-12 relative shadow-[16px_16px_0_0_var(--color-analog-text)]">
              <div className="absolute top-0 left-0 w-full h-8 border-b-4 border-analog-text bg-analog-accent/20 flex items-center px-4 gap-2">
                <div className="w-4 h-4 border-2 border-analog-text bg-analog-bg"></div>
                <div className="w-4 h-4 border-2 border-analog-text bg-analog-secondary"></div>
                <span className="font-mono text-xs font-bold ml-auto text-analog-text">connect.exe</span>
              </div>

              <div className="mt-8 md:grid md:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 font-sans tracking-tighter">
                    {text.contact_title1} <span className="text-analog-accent underline decoration-4">{text.contact_title2}</span>
                  </h2>
                  <p className="font-mono text-analog-text/80 mb-8 leading-relaxed">
                    {text.contact_desc}
                  </p>
                  
                  <div className="font-mono text-sm space-y-4">
                    <p className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                      <span className="text-analog-text/50">EMAIL:</span> 
                      <a href="mailto:moiseshe45@gmail.com" className="font-bold hover:text-analog-accent transition-colors underline underline-offset-4 break-all">moiseshe45@gmail.com</a>
                    </p>
                    <p className="flex items-center gap-3">
                      <span className="text-analog-text/50">STATUS:</span> 
                      <span className="bg-green-500/20 text-green-400 px-2 py-0.5 border border-green-500/50 animate-pulse">{text.status_avail}</span>
                    </p>
                  </div>
                </div>

                <div className="mt-12 md:mt-0 flex flex-col justify-center gap-4 font-mono font-bold text-sm">
                  <a href="https://github.com/CarlosMoiseHerreraAlvarado" className="border-2 border-analog-text p-4 flex justify-between items-center hover:bg-analog-text hover:text-analog-bg transition-colors">
                    <span>[ GITHUB ]</span><span>→</span>
                  </a>
                  <a href="#" className="border-2 border-analog-text p-4 flex justify-between items-center hover:bg-analog-text hover:text-analog-bg transition-colors">
                    <span>[ LINKEDIN ]</span><span>→</span>
                  </a>
                  <a href="#" className="border-2 border-analog-text p-4 flex justify-between items-center hover:bg-analog-text hover:text-analog-bg transition-colors">
                    <span>[ DOWNLOAD_CV ]</span><span>↓</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

        </main>
        
        {/* Footer */}
        <footer className="border-t-2 border-analog-text/30 max-w-6xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-xs text-analog-text/60">
          <p>© {new Date().getFullYear()} MoisesDev // END_OF_FILE</p>
          <p>Built with React + Raw Styling</p>
        </footer>
      </div>
    </>
  );
}

export default App;
