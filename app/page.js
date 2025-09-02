"use client";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Download,
  Rocket,
  GraduationCap,
  Star,
  Disc,
  Palette,
  Award,
  ChevronDown,
  Menu,
  X,
  Sparkles
} from "lucide-react";
import SendMessageForm from '@/component/sendMessageForm/sendMessageForm';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const sectionRefs = useRef({});

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const navItems = [
    { href: "#about", label: "About" },
    { href: "#education", label: "Education" },
    { href: "#contact", label: "Contact" },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 text-slate-900 transition-colors duration-300">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute left-[10%] top-[20%] h-64 w-64 rounded-full bg-gradient-to-r from-indigo-200 to-purple-200 opacity-40 blur-3xl"></div>
        <div className="absolute right-[10%] bottom-[20%] h-64 w-64 rounded-full bg-gradient-to-r from-rose-200 to-pink-200 opacity-40 blur-3xl"></div>
      </div>

      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/90 border-b border-slate-200/60 transition-colors duration-300">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex h-16 items-center justify-between">
            <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
              <motion.span 
                whileHover={{ rotate: 5, scale: 1.05 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 via-fuchsia-600 to-rose-600 text-white shadow-sm"
              >
                AWB
              </motion.span>
              <span className="hidden sm:block">Alishbah Wazir Bhatti</span>
            </a>
            
            <nav className="hidden md:flex items-center gap-6 text-sm">
              {navItems.map((n) => (
                <a 
                  key={n.href} 
                  href={n.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(n.href);
                  }}
                  className={`relative px-1 py-2 transition-colors ${activeSection === n.href.substring(1) ? 'text-indigo-600 font-medium' : 'hover:text-indigo-600'}`}
                >
                  {n.label}
                  {activeSection === n.href.substring(1) && (
                    <motion.div 
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600 rounded-full"
                    />
                  )}
                </a>
              ))}
            </nav>
            
            <div className="flex items-center gap-2">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection("#contact");
                }}
                className="hidden sm:inline-flex items-center gap-2 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white px-4 py-2 text-sm shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
              >
                <Rocket className="h-4 w-4" />
                Hire Me
              </a>
              
              <button 
                className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 hover:bg-slate-100"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
        
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-slate-200 bg-white/80 backdrop-blur transition-colors duration-300"
            >
              <nav className="px-4 py-3 flex flex-col gap-3">
                {navItems.map((n) => (
                  <a 
                    key={n.href} 
                    href={n.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(n.href);
                    }}
                    className={`py-2 px-3 rounded-lg transition-colors ${activeSection === n.href.substring(1) ? 'bg-indigo-100 text-indigo-700' : 'hover:bg-slate-100'}`}
                  >
                    {n.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <section id="top" className="relative overflow-hidden" ref={el => sectionRefs.current.top = el}>
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="pointer-events-none absolute left-1/2 top-[-10%] h-[44rem] w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-400 via-fuchsia-400 to-rose-400 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <motion.div 
              initial={{ opacity: 0, y: 24 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.6 }} 
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <motion.p 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-3 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm backdrop-blur"
              >
                <Star className="h-3.5 w-3.5" /> BS AI @ Bahria University (E-9)
              </motion.p>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Hi, I'm <span className="bg-gradient-to-tr from-indigo-600 via-fuchsia-600 to-rose-600 bg-clip-text text-transparent">Alishbah</span>
              </h1>
              <p className="mt-4 text-lg text-slate-600">
                Aspiring AI engineer, 3D enthusiast, and football lover. I design learning systems and craft visuals in Blender—bringing ideas to life.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="#projects" 
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#projects");
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 px-4 py-2 text-white shadow hover:shadow-md transition-all"
                >
                  <Rocket className="h-4 w-4" /> View Projects
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="/Alishbah_Wazir_Bhatti_CV.pdf" 
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-4 py-2 hover:bg-slate-100 transition-all"
                >
                  <Download className="h-4 w-4" /> Download CV
                </motion.a>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <motion.a 
                  whileHover={{ y: -2 }}
                  href="mailto:alishbahwazirbhatti@gmail.com" 
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-indigo-600 transition-colors"
                >
                  <Mail className="h-5 w-5" /> Email
                </motion.a>
                <motion.a 
                  whileHover={{ y: -2 }}
                  href="https://www.linkedin.com/in/alishbahwazirbhatti/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-indigo-600 transition-colors"
                >
                  <Linkedin className="h-5 w-5" /> LinkedIn
                </motion.a>
                <motion.a 
                  whileHover={{ y: -2 }}
                  href="https://github.com/alishbahwazirbhatti" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-indigo-600 transition-colors"
                >
                  <Github className="h-5 w-5" /> GitHub
                </motion.a>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              transition={{ duration: 0.6, delay: 0.1 }} 
              viewport={{ once: true }} 
              className="mx-auto order-1 md:order-2"
            >
              <div className="relative h-64 w-64 sm:h-80 sm:w-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500 rounded-[2rem] blur-md opacity-50 animate-pulse"></div>
                <div className="relative h-full w-full rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-slate-200 z-10 bg-gradient-to-tr from-indigo-400 via-fuchsia-400 to-rose-400 flex items-center justify-center text-white">
                  <span className="text-lg font-semibold">
                    <Image
                      src='/avatar.png'
                      alt="alishbah_wazir_bhatti" 
                      fill
                    />
                  </span>
                </div>
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -z-10 inset-[-10px] bg-gradient-to-tr from-indigo-500 via-fuchsia-500 to-rose-500 rounded-[2rem] opacity-70"
                ></motion.div>
              </div>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex justify-center"
          >
            <button 
              onClick={() => scrollToSection("#about")}
              className="animate-bounce inline-flex items-center gap-1 text-slate-500"
            >
              <span className="text-sm">Scroll to explore</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-16" ref={el => sectionRefs.current.about = el}>
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.5 }} 
          className="grid gap-8 md:grid-cols-3"
        >
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-6 relative inline-block">
              About Me
              <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>
            </h2>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">
              I'm <span className="font-medium text-indigo-600">Alishbah Wazir Bhatti</span>, currently pursuing a <span className="font-medium">BS in Artificial Intelligence</span> at <span className="font-medium">Bahria University E-9 Campus</span>.
              I completed my <span className="font-medium">Matric</span> and <span className="font-medium">FSc</span> from <span className="font-medium">Fazaia Education System Schools (FESS) E-9 Islamabad</span> where I also served as a <span className="font-medium">House Captain</span>.
              Beyond academics, I enjoy playing <span className="font-medium">football</span> and creating <span className="font-medium">3D designs in Blender</span>.
            </p>
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-8 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-100"
            >
              <h3 className="font-semibold text-indigo-700 mb-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                My Passion
              </h3>
              <p className="text-slate-600">
                I'm fascinated by the intersection of artificial intelligence and creative expression. Whether it's designing intelligent systems or creating 3D visualizations, 
                I love bringing innovative ideas to life through technology.
              </p>
            </motion.div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/60 p-6 shadow-sm backdrop-blur">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Award className="h-5 w-5 text-indigo-500" />
              Highlights
            </h3>
            <ul className="space-y-4 text-slate-700">
              <motion.li 
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-start gap-3"
              >
                <Award className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                <span>House Captain — FESS (Leadership role managing student activities and events)</span>
              </motion.li>
              <motion.li 
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-start gap-3"
              >
                <Disc className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                <span>Football Enthusiast (Active player with team experience and tactical knowledge)</span>
              </motion.li>
              <motion.li 
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-start gap-3"
              >
                <Palette className="h-5 w-5 text-indigo-500 mt-0.5 flex-shrink-0" />
                <span>Blender 3D Creator (Experienced in 3D modeling, animation and rendering)</span>
              </motion.li>
            </ul>
          </div>
        </motion.div>
      </section>

      <section id="education" className="mx-auto max-w-6xl px-4 py-16" ref={el => sectionRefs.current.education = el}>
        <h2 className="text-3xl font-bold mb-6 relative inline-block">
          Education
          <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <EduCard
            title="Bahria University — E-9 Campus"
            subtitle="BS Artificial Intelligence (Ongoing)"
            details="Exploring ML, DL, data science, and software engineering. Expected graduation: 2025."
            icon={<GraduationCap className="h-5 w-5" />}
            period="2021 - Present"
          />
          <EduCard
            title="Fazaia Education System Schools (FESS) — E-9 Islamabad"
            subtitle="Matric & FSc"
            details="Leadership as House Captain; strong foundations in science and mathematics. Achieved top grades in computer science and physics."
            icon={<GraduationCap className="h-5 w-5" />}
            period="2019 - 2021"
          />
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 py-16" ref={el => sectionRefs.current.contact = el}>
        <h2 className="text-3xl font-bold mb-6 relative inline-block">
          Get In Touch
          <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></span>
        </h2>
        <p className="text-slate-600 max-w-2xl mb-8">
          Have a project in mind or want to discuss AI, 3D design, or even football tactics? Feel free to reach out!
        </p>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-indigo-600">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-100">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Mail className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <a href="mailto:alishbahwazirbhatti@gmail.com" className="text-slate-700 hover:text-indigo-600 transition-colors">
                    alishbahwazirbhatti@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-100">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Linkedin className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">LinkedIn</p>
                  <a href="https://www.linkedin.com/in/alishbahwazirbhatti/" target="_blank" rel="noreferrer" className="text-slate-700 hover:text-indigo-600 transition-colors">
                    linkedin.com/in/alishbahwazirbhatti
                  </a>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-100">
                <div className="p-2 bg-indigo-100 rounded-lg">
                  <Github className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">GitHub</p>
                  <a href="https://github.com/alishbahwazirbhatti" target="_blank" rel="noreferrer" className="text-slate-700 hover:text-indigo-600 transition-colors">
                    github.com/alishbahwazirbhatti
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <SendMessageForm/>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-4 py-10 mt-12 border-t border-slate-200 transition-colors duration-300">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-fuchsia-600 to-rose-600 text-white text-sm font-semibold shadow-sm">AWB</span>
            <p className="text-sm text-slate-500">© {new Date().getFullYear()} Alishbah Wazir Bhatti. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <a 
              href="#top" 
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#top");
              }}
              className="rounded-xl border border-slate-200 px-3 py-1 hover:bg-slate-100 transition-colors flex items-center gap-1"
            >
              <ChevronDown className="h-4 w-4 rotate-180" /> Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function EduCard({ title, subtitle, details, icon, period }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm backdrop-blur hover:shadow-md transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-700">
          {icon}
          <span>Education</span>
        </div>
        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">{period}</span>
      </div>
      <h3 className="text-lg font-semibold group-hover:text-indigo-600 transition-colors">{title}</h3>
      <p className="mt-1 text-sm text-slate-600 font-medium">{subtitle}</p>
      <p className="mt-3 text-sm text-slate-600">{details}</p>
    </motion.div>
  );
}