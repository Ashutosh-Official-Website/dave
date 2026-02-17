
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useInView } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, Twitter, Mail, Menu, X, Terminal, Sparkles, Globe, Quote, ExternalLink, ChevronRight } from 'lucide-react';
import { PROJECTS, EXPERIENCE, SOCIALS, NAV_LINKS, SERVICES, TESTIMONIALS } from './constants';
import { Project, Experience, Service, Testimonial } from './types';

// --- Global Utilities ---

const MagneticButton: React.FC<{ children: React.ReactNode; className?: string; href?: string }> = ({ children, className, href }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current?.getBoundingClientRect() || { left: 0, top: 0, width: 0, height: 0 };
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  const content = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );

  return href ? <a href={href}>{content}</a> : content;
};

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY });
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference hidden md:block"
        animate={{ x: position.x - 8, y: position.y - 8, scale: isHovering ? 2 : 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 400, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border border-white/20 rounded-full pointer-events-none z-[9999] hidden md:block"
        animate={{ x: position.x - 20, y: position.y - 20, scale: isHovering ? 1.8 : 1 }}
        transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.8 }}
      />
    </>
  );
};

const GridBackground = () => (
  <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden opacity-30">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:60px_60px]" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_1000px_at_50%_50%,rgba(10,10,10,0)_0,rgba(3,3,3,1)_100%)]" />
    <motion.div 
      animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
      transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute top-[20%] -left-[10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full" 
    />
    <motion.div 
      animate={{ x: [0, -40, 0], y: [0, 60, 0] }}
      transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      className="absolute bottom-[10%] -right-[10%] w-[40%] h-[60%] bg-purple-500/5 blur-[120px] rounded-full" 
    />
  </div>
);

const SectionTitle: React.FC<{ title: string; subtitle?: string; align?: 'left' | 'center' }> = ({ title, subtitle, align = 'left' }) => (
  <div className={`mb-16 md:mb-24 ${align === 'center' ? 'text-center' : 'text-left'}`}>
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`flex items-center gap-4 mb-4 ${align === 'center' ? 'justify-center' : ''}`}
    >
      <div className="w-12 h-[1px] bg-white/30" />
      <span className="mono text-[10px] uppercase tracking-[0.4em] text-white/40">{subtitle || "Selected Work"}</span>
    </motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-5xl md:text-8xl font-bold gradient-text tracking-tighter"
    >
      {title}
    </motion.h2>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-[100] transition-all duration-500 rounded-full ${scrolled ? 'py-3 glass px-8' : 'py-5 px-4'}`}>
      <div className="flex justify-between items-center">
        <motion.a 
          href="#" 
          className="text-xl font-bold tracking-tighter flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black text-xs">D</div>
          <span>Dave<span className="text-white/40">.C</span></span>
        </motion.a>

        <div className="hidden md:flex gap-10 items-center">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="mono text-[10px] uppercase tracking-[0.3em] hover:text-white/60 transition-colors">
              {link.label}
            </a>
          ))}
          <MagneticButton href="#contact" className="px-6 py-2 bg-white text-black rounded-full text-[10px] uppercase mono tracking-widest font-bold hover:bg-white/90 transition-all">
            Contact
          </MagneticButton>
        </div>

        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass mt-4 p-8 rounded-3xl flex flex-col gap-6 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-3xl font-bold tracking-tight" 
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <motion.div 
      ref={container}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="group relative"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-3xl glass mb-8">
        <motion.img 
          style={{ y }}
          src={project.image} 
          alt={project.title}
          className="w-full h-[120%] object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-8 right-8 overflow-hidden">
          <motion.a 
            href={project.link}
            whileHover={{ scale: 1.1, rotate: 45 }}
            className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-10 group-hover:translate-y-0 transition-all duration-500"
          >
            <ArrowUpRight size={24} />
          </motion.a>
        </div>
      </div>
      <div className="flex justify-between items-end">
        <div className="max-w-md">
          <div className="flex items-center gap-3 mb-3">
            <span className="mono text-[10px] uppercase tracking-widest text-white/40">{project.category}</span>
            <div className="w-4 h-[1px] bg-white/20" />
            <span className="mono text-[10px] text-white/30">{project.year}</span>
          </div>
          <h3 className="text-3xl font-bold mb-4 group-hover:translate-x-2 transition-transform duration-500">{project.title}</h3>
          <p className="text-white/50 text-sm leading-relaxed">{project.description}</p>
        </div>
      </div>
    </motion.div>
  );
};

const ServiceCard: React.FC<{ service: Service; index: number }> = ({ service, index }) => {
  const icons: Record<string, any> = { Sparkles, Globe, Terminal };
  const Icon = icons[service.icon] || Sparkles;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="p-10 rounded-3xl glass hover:bg-white/5 transition-colors group border border-white/5 hover:border-white/20"
    >
      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
        <Icon size={24} className="text-white/80" />
      </div>
      <h4 className="text-2xl font-bold mb-4">{service.title}</h4>
      <p className="text-white/40 leading-relaxed text-sm">{service.description}</p>
    </motion.div>
  );
};

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="p-8 rounded-3xl glass relative"
  >
    <Quote size={40} className="absolute top-8 right-8 text-white/5" />
    <p className="text-xl text-white/70 italic mb-8 leading-relaxed">"{testimonial.content}"</p>
    <div className="flex items-center gap-4">
      <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border border-white/10" />
      <div>
        <div className="font-bold text-sm">{testimonial.name}</div>
        <div className="mono text-[10px] uppercase tracking-widest text-white/30">{testimonial.role}</div>
      </div>
    </div>
  </motion.div>
);

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div ref={containerRef} className="relative min-h-screen">
      <CustomCursor />
      <GridBackground />
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 pt-32 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border border-white/10 mb-10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="mono text-[9px] uppercase tracking-[0.4em] text-white/60">Currently available for design leadership</span>
            </div>
            
            <h1 className="text-[12vw] md:text-[9rem] font-bold leading-[0.85] tracking-tighter mb-16 select-none">
              Creative<br />
              <span className="gradient-text italic">Technologist</span>
            </h1>

            <div className="flex flex-col lg:flex-row gap-16 lg:items-end justify-between">
              <div className="max-w-2xl">
                <p className="text-2xl md:text-3xl text-white/40 leading-tight mb-10">
                  I architect <span className="text-white font-medium">high-fidelity</span> interfaces and immersive systems that push the boundaries of digital interaction.
                </p>
                <div className="flex flex-wrap gap-8">
                  <div className="flex flex-col gap-2">
                    <span className="mono text-[10px] uppercase tracking-widest text-white/20">Specialized In</span>
                    <span className="text-sm font-medium">Interaction Design & Neural Interfaces</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="mono text-[10px] uppercase tracking-widest text-white/20">Location</span>
                    <span className="text-sm font-medium">Remote / Global</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-10">
                 <div className="flex gap-4">
                  {SOCIALS.map(s => (
                    <a key={s.label} href={s.url} className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500">
                      <ExternalLink size={18} />
                    </a>
                  ))}
                 </div>
                 <motion.div 
                   animate={{ y: [0, 10, 0] }} 
                   transition={{ duration: 2, repeat: Infinity }}
                   className="hidden lg:block w-px h-24 bg-gradient-to-b from-white to-transparent" 
                 />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Work */}
      <section id="work" className="py-32 md:py-60 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="The Portfolio" subtitle="Selected Projects (2022-2024)" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-32">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 md:py-60 px-6 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="The Expertise" subtitle="Core Services" align="center" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <ServiceCard key={idx} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-32 md:py-60 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square max-w-lg mx-auto lg:mx-0 group"
            >
              <div className="absolute inset-0 rounded-[4rem] border border-white/10 overflow-hidden rotate-3 group-hover:rotate-0 transition-transform duration-700">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&h=800&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-40 hover:opacity-100 hover:grayscale-0 transition-all duration-700" alt="Dave Choudhry" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 glass rounded-[3rem] p-8 -rotate-6 group-hover:rotate-0 transition-transform duration-700 flex flex-col justify-center border border-white/20">
                <div className="text-4xl font-bold mb-1">6+</div>
                <div className="mono text-[10px] uppercase tracking-widest text-white/40">Years crafting digital souls</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionTitle title="The Story" subtitle="About Dave" />
              <p className="text-3xl md:text-4xl text-white mb-10 leading-[1.2]">
                I believe that technology should be an <span className="italic text-white/40">extension</span> of human intuition.
              </p>
              <div className="space-y-6 text-white/50 text-lg leading-relaxed mb-12">
                <p>
                  As Dave Choudhry, I've spent the last decade navigating the intersection of logic and beauty. My journey began in physical product design, which taught me the weight of materials and the importance of haptics—principles I now apply to every pixel I touch.
                </p>
                <p>
                  Today, I lead design initiatives for forward-thinking startups and established tech giants, focusing on building systems that are as scalable as they are poetic.
                </p>
              </div>
              <div className="flex flex-wrap gap-12">
                <div className="flex flex-col gap-2">
                  <span className="mono text-[10px] uppercase tracking-widest text-white/20">Recent Awards</span>
                  <span className="text-sm font-bold">FWA Site of the Day × 3</span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="mono text-[10px] uppercase tracking-widest text-white/20">Philosophy</span>
                  <span className="text-sm font-bold">Brutalist Minimalism</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-32 md:py-60 px-6 border-y border-white/5 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="The Path" subtitle="Experience" />
          <div className="space-y-0">
            {EXPERIENCE.map((exp, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group py-16 border-b border-white/5 flex flex-col lg:flex-row gap-10 lg:gap-24 hover:bg-white/[0.02] transition-colors px-6 -mx-6 rounded-2xl"
              >
                <div className="lg:w-1/4 mono text-xs uppercase tracking-[0.3em] text-white/30 pt-2">{exp.period}</div>
                <div className="lg:w-1/4">
                  <h4 className="text-2xl font-bold mb-1">{exp.role}</h4>
                  <div className="text-white/40 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                    {exp.company}
                  </div>
                </div>
                <div className="lg:w-2/4 text-lg text-white/60 leading-relaxed max-w-xl">
                  {exp.description}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 md:py-60 px-6">
        <div className="max-w-7xl mx-auto">
          <SectionTitle title="The Impact" subtitle="Testimonials" align="center" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <TestimonialCard key={idx} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-32 md:py-60 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-[radial-gradient(circle_600px_at_50%_50%,rgba(255,255,255,0.03)_0,transparent_100%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="mono text-[10px] uppercase tracking-[0.6em] text-white/30 mb-8 block">Got a challenge?</span>
            <h2 className="text-6xl md:text-[10rem] font-bold mb-16 gradient-text leading-[0.85] tracking-tighter">
              Let's craft the<br />extraordinary.
            </h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
              <MagneticButton href="mailto:hello@dave.design" className="px-14 py-8 bg-white text-black rounded-full font-bold uppercase tracking-[0.3em] text-sm hover:scale-105 transition-transform flex items-center gap-3">
                Send a Message <ChevronRight size={18} />
              </MagneticButton>
              <div className="flex flex-col items-center md:items-start gap-4">
                <span className="mono text-[10px] uppercase tracking-widest text-white/20">Global availability</span>
                <span className="text-xl font-medium">hello@dave.design</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-16 mb-20">
            <div className="max-w-sm">
              <div className="text-2xl font-bold tracking-tighter mb-6">Dave<span className="text-white/30">.C</span></div>
              <p className="text-white/30 text-sm leading-relaxed">
                A design laboratory exploring the boundaries of human interaction, data visualization, and technological poetics.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-16 gap-y-8">
              {NAV_LINKS.map(l => (
                <a key={l.label} href={l.href} className="mono text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">{l.label}</a>
              ))}
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-10">
            <div className="flex gap-10">
              {SOCIALS.map(s => (
                <a key={s.label} href={s.url} className="mono text-[9px] uppercase tracking-[0.2em] text-white/20 hover:text-white transition-colors">{s.label}</a>
              ))}
            </div>
            <div className="flex items-center gap-3 mono text-[9px] uppercase tracking-[0.2em] text-white/20">
              <span>DESIGNED BY DAVE</span>
              <div className="w-1 h-1 rounded-full bg-white/20" />
              <span>DEVELOPED FOR THE FUTURE</span>
              <div className="w-1 h-1 rounded-full bg-white/20" />
              <span>&copy; 2024</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
