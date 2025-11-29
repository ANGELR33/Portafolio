import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Code, Terminal, Cpu, Globe, ExternalLink, User, Briefcase, Database, Layout } from 'lucide-react';

// Componente principal
export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Efecto para seguir el mouse (usado para efectos de luz sutiles)
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-white font-sans overflow-hidden selection:bg-purple-500 selection:text-white">

      {/* --- FONDO LÍQUIDO ANIMADO --- */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-purple-600/30 rounded-full blur-[100px] animate-blob mix-blend-screen"></div>
        <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] bg-blue-600/30 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[45vw] h-[45vw] bg-cyan-500/20 rounded-full blur-[100px] animate-blob animation-delay-4000 mix-blend-screen"></div>
        {/* Capa de ruido (grain) para textura */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
      </div>

      {/* --- NAVBAR FLOTANTE (GLASS) --- */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 shadow-2xl flex justify-between items-center">
          {['home', 'proyectos', 'sobre-mi', 'contacto'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`capitalize text-sm font-medium transition-all duration-300 relative px-3 py-1 ${activeSection === item ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
            >
              {activeSection === item && (
                <span className="absolute inset-0 bg-white/10 rounded-full -z-10 animate-pulse"></span>
              )}
              {item.replace('-', ' ')}
            </button>
          ))}
        </div>
      </nav>

      {/* --- CONTENIDO PRINCIPAL --- */}
      <main className="relative z-10 px-6 pt-32 pb-20 max-w-5xl mx-auto space-y-32">

        {/* SECCIÓN HERO */}
        <section id="home" className="min-h-[60vh] flex flex-col justify-center items-start text-left">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              DISPONIBLE PARA TRABAJAR
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Creando experiencias <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                digitales líquidas.
              </span>
            </h1>

            <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
              Hola, soy <span className="text-white font-semibold">Angel Rodriguez</span>. Desarrollador Full Stack apasionado por el diseño UI/UX, el rendimiento web y crear interfaces que se sienten vivas.
            </p>

            <div className="flex gap-4 pt-4">
              <SocialButton icon={<Github size={20} />} href="https://github.com/ANGELR27" label="GitHub" />
              <SocialButton icon={<Linkedin size={20} />} href="https://www.linkedin.com/in/angel-rodr%C3%ADguez-632b33231/" label="LinkedIn" />
              <SocialButton icon={<Mail size={20} />} href="mailto:angelrodriguez270520@gmail.com" label="Email" />
            </div>
          </div>
        </section>

        {/* SECCIÓN PROYECTOS (BENTO GRID) */}
        <section id="proyectos" className="space-y-12">
          <SectionHeader title="Proyectos Destacados" subtitle="Código hecho arte" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Proyecto 1 - Grande (Editor Colaborativo) */}
            <GlassCard className="md:col-span-2 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/90 z-10"></div>
              <img
                src="./editor.png"
                alt="Editor Colaborativo"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Editor de Código Colaborativo</h3>
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                      IDE web en tiempo real con resaltado de sintaxis para múltiples lenguajes (JS, Python, Java). Permite programación en pareja con cursores compartidos.
                    </p>
                    <div className="flex gap-2">
                      <TechBadge>React.js</TechBadge>
                      <TechBadge>Supabase</TechBadge>
                      <TechBadge>WebSocket</TechBadge>
                    </div>
                  </div>
                  <a href="https://angr.vercel.app/" className="p-3 bg-white text-black rounded-full hover:bg-gray-200 transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
            </GlassCard>

            {/* Proyecto 2 (CRUD JavaFX) */}
            <GlassCard className="group flex flex-col justify-between p-6 hover:bg-white/10 transition-colors">
              <div>
                <div className="h-12 w-12 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400 mb-4">
                  <Database size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Sistema CRUD Desktop</h3>
                <p className="text-gray-400 text-sm">Aplicación de escritorio robusta para gestión de datos empresariales.</p>
              </div>
              <div className="mt-4 flex justify-between items-center border-t border-white/10 pt-4">
                <div className="flex gap-2">
                  <TechBadge>Java</TechBadge>
                  <TechBadge>JavaFX</TechBadge>
                </div>
                <Github size={18} className="text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </GlassCard>

            {/* Proyecto 3 (Portafolio Glass Vanilla) */}
            <GlassCard className="group flex flex-col justify-between p-6 hover:bg-white/10 transition-colors">
              <div>
                <div className="h-12 w-12 rounded-xl bg-pink-500/20 flex items-center justify-center text-pink-400 mb-4">
                  <Layout size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Portafolio Glass UI</h3>
                <p className="text-gray-400 text-sm">Diseño experimental enfocado en efectos visuales de vidrio y sombras profundas.</p>
              </div>
              <div className="mt-4 flex justify-between items-center border-t border-white/10 pt-4">
                <div className="flex gap-2">
                  <TechBadge>HTML</TechBadge>
                  <TechBadge>CSS</TechBadge>
                  <TechBadge>JS</TechBadge>
                </div>
                <Github size={18} className="text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </GlassCard>

            {/* Proyecto 4 - Grande (E-commerce) */}
            <GlassCard className="md:col-span-2 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1000&auto=format&fit=crop"
                alt="E-commerce"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">E-Commerce Full Stack</h3>
                    <p className="text-gray-300 text-sm mb-4">
                      Plataforma de ventas completa. Frontend vanilla optimizado y Backend robusto con panel de administrador y carrito de compras.
                    </p>
                    <div className="flex gap-2">
                      <TechBadge>JS Vanilla</TechBadge>
                      <TechBadge>Spring Boot</TechBadge>
                      <TechBadge>Java</TechBadge>
                    </div>
                  </div>
                  <a href="#" className="p-3 bg-white text-black rounded-full hover:bg-gray-200 transition-colors">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* SECCIÓN SOBRE MÍ / STACK */}
        <section id="sobre-mi" className="space-y-12">
          <SectionHeader title="Mi Arsenal" subtitle="Tecnologías y herramientas que domino" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <SkillCard icon={<Code />} title="Frontend" skills="React, JS Vanilla, HTML/CSS, Tailwind" delay="0" />
            <SkillCard icon={<Terminal />} title="Backend" skills="Java, Spring Boot, Supabase, SQL" delay="100" />
            <SkillCard icon={<Briefcase />} title="Herramientas" skills="Git, JavaFX, Figma, Vercel" delay="200" />
            <SkillCard icon={<User />} title="Soft Skills" skills="Comunicación, Liderazgo, Agile" delay="300" />
          </div>

          <GlassCard className="p-8 mt-8 flex flex-col md:flex-row items-center gap-8">
            <div className="w-full md:w-1/3 flex justify-center">
              <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 p-1 relative group">
                <div className="absolute inset-0 rounded-full blur-md bg-white/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4"
                  alt="Avatar"
                  className="w-full h-full rounded-full bg-black/50 object-cover border-4 border-black"
                />
              </div>
            </div>
            <div className="w-full md:w-2/3 text-center md:text-left">
              <h3 className="text-2xl font-bold mb-4">Más que código</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Soy un desarrollador obsesionado con el detalle. No solo escribo código limpio, sino que me preocupo por la accesibilidad, el SEO y la experiencia del usuario final. Mi filosofía es similar a la de "Midudev": compartir conocimiento y construir en público.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Stat number="+5" label="Años Exp." />
                <Stat number="+20" label="Proyectos" />
                <Stat number="100%" label="Compromiso" />
              </div>
            </div>
          </GlassCard>
        </section>

        {/* SECCIÓN CONTACTO */}
        <section id="contacto" className="max-w-2xl mx-auto text-center space-y-8 pb-20">
          <h2 className="text-4xl font-bold">¿Tienes una idea?</h2>
          <p className="text-gray-400">
            Estoy abierto a oportunidades freelance y ofertas laborales a tiempo completo. Hablemos de cómo puedo aportar valor a tu equipo.
          </p>
          <a
            href="mailto:angelrodriguez270520@gmail.com"
            className="inline-flex items-center gap-2 bg-white text-black font-bold py-4 px-8 rounded-full hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"
          >
            <Mail size={20} />
            Contactar Ahora
          </a>
        </section>

        <footer className="text-center text-gray-600 text-sm py-8 border-t border-white/5">
          <p>© {new Date().getFullYear()} Angel Rodriguez. Creado con React & Tailwind.</p>
        </footer>

      </main>

      {/* CSS Styles adicionales para animaciones específicas que Tailwind no tiene por defecto */}
      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

// --- SUBCOMPONENTES ---

function GlassCard({ children, className = '' }) {
  return (
    <div className={`bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl shadow-xl hover:border-white/20 transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h2 className="text-3xl md:text-4xl font-bold mb-2">{title}</h2>
      <p className="text-gray-400 font-light text-lg">{subtitle}</p>
    </div>
  );
}

function TechBadge({ children }) {
  return (
    <span className="px-3 py-1 bg-white/10 text-xs rounded-full border border-white/5 text-gray-300 backdrop-blur-sm">
      {children}
    </span>
  );
}

function SocialButton({ icon, href, label }) {
  return (
    <a
      href={href}
      className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/20 hover:scale-110 transition-all text-gray-300 hover:text-white group relative"
      aria-label={label}
    >
      {icon}
    </a>
  );
}

function SkillCard({ icon, title, skills, delay }) {
  return (
    <GlassCard className="p-6 hover:-translate-y-2 hover:bg-white/10 transition-transform duration-300">
      <div className="text-blue-400 mb-4">{icon}</div>
      <h4 className="font-bold text-lg mb-2">{title}</h4>
      <p className="text-sm text-gray-400 leading-relaxed">{skills}</p>
    </GlassCard>
  );
}

function Stat({ number, label }) {
  return (
    <div className="flex flex-col items-center md:items-start px-4 border-l border-white/10 first:border-0 md:first:border-l-0 md:pl-0">
      <span className="text-2xl font-bold text-white">{number}</span>
      <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
    </div>
  );
}