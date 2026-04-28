/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code2, 
  Database, 
  Globe, 
  Mail, 
  Github, 
  Linkedin, 
  Twitter, 
  Terminal, 
  Cpu, 
  Server, 
  Layers,
  ExternalLink,
  Send,
  CheckCircle2,
  Menu,
  X,
  Phone
} from 'lucide-react';

// --- Types ---

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link: string;
  image: string;
}

interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
}

interface Experience {
  company: string;
  role: string;
  period: string;
  contributions: string[];
}

// --- Data ---

const EXPERIENCES: Experience[] = [
  {
    company: "Oner Systems Limited",
    role: "Software Engineer",
    period: "September 2024 – Present",
    contributions: [
      "Development new modules in their existing ERP software and develop any changes to the existing modules.",
      "Designing SQL Table, and write SQL code for Trigger, and Store Procedure."
    ]
  },
  {
    company: "Technology and Business Solutions Ltd",
    role: "Junior Software Engineer",
    period: "February 2024 – August 2024",
    contributions: [
      "Enhancing the developed dynamics solution by creating Windows services on .NET.",
      "Support of bug fixes on their already developed components.",
      "Designing SQL Table, Creating report with export pdf, xlsx format."
    ]
  }
];

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Enterprise Inventory System",
    description: "A full-scale inventory management system built with ASP.NET Core Web API and AngularJS (v1.x). Features real-time stock tracking and complex MSSQL queries.",
    tech: ["ASP.NET Core", "MSSQL", "AngularJS", "Entity Framework"],
    link: "#",
    image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Healthcare Portal",
    description: "Patient management portal utilizing jQuery AJAX for smooth, no-refresh data fetching and dynamic UI updates.",
    tech: ["JavaScript", "jQuery", "Web API", "Bootstrap"],
    link: "#",
    image: "https://images.unsplash.com/photo-1576091160550-217359f4ecf8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "E-Commerce Backend",
    description: "Robust RESTful services handling high-concurrency transactions using EF Core and SQL Server optimization.",
    tech: ["ASP.NET Core", "EF Core", "MSSQL", "Dapper"],
    link: "#",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=800"
  }
];

const SKILLS: Skill[] = [
  { name: ".NET Core, C#", level: 90, icon: <Server className="w-5 h-5" /> },
  { name: "ASP.NET Web API", level: 95, icon: <Globe className="w-5 h-5" /> },
  { name: "MSSQL, EF Core", level: 85, icon: <Database className="w-5 h-5" /> },
  { name: "Angular JS", level: 88, icon: <Code2 className="w-5 h-5" /> },
  { name: "JavaScript", level: 92, icon: <Code2 className="w-5 h-5" /> },
  { name: "AJAX", level: 90, icon: <Terminal className="w-5 h-5" /> },
  { name: "jQuery", level: 85, icon: <Terminal className="w-5 h-5" /> },
];

// --- Components ---

const TypingAnimation = ({ texts }: { texts: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === texts[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, texts]);

  return (
    <span className="text-cyan-400 font-mono">
      {texts[index].substring(0, subIndex)}
      <span className="animate-pulse">|</span>
    </span>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('loading');
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://formspree.io/f/xvgzogye', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...data,
          _subject: `New Portfolio Inquiry from ${data.name}`,
          _replyto: data.email
        })
      });

      if (response.ok) {
        setFormStatus('success');
        e.currentTarget.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      console.error('AJAX Error:', error);
      setFormStatus('idle');
      alert('Something went wrong. Please try again or email me directly.');
    }
  };

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'EXPERIENCE', href: '#experience' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200 font-sans">
      
      {/* --- Navigation --- */}
      <nav className="fixed top-4 left-6 right-6 z-50 glass h-16 rounded-2xl flex items-center justify-between px-10 transition-all duration-300">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center text-black font-black text-sm">R</div>
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm font-bold tracking-tighter text-white uppercase"
          >
            Jahidul Islam Riyad
          </motion.div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href}
              className="text-[10px] font-bold tracking-widest text-slate-400 hover:text-cyan-400 transition-colors uppercase"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact"
            className="px-6 py-2 rounded-full border border-cyan-400/30 text-cyan-400 text-[10px] font-bold tracking-widest uppercase hover:bg-cyan-400 hover:text-black transition-all"
          >
            HIRE ME
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button className="md:hidden text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 right-0 md:hidden glass rounded-3xl p-8 z-40"
            >
              <div className="flex flex-col gap-6 text-center">
                {navLinks.map((link) => (
                  <a 
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-xs font-bold tracking-widest text-slate-300 hover:text-cyan-400"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- Hero Section --- */}
      <section id="about" className="relative pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="relative inline-block mb-10 group">
                <img 
                  src="https://raw.githubusercontent.com/MDriyad017/ProfilePicture/main/Riyad_Photo.png" 
                  alt="Jahidul Islam Riyad"
                  className="w-32 h-32 rounded-3xl grayscale object-cover border-2 border-cyan-400/30 group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute -bottom-2 -right-2 bg-cyan-400 text-black text-[9px] px-2 py-1 font-black rounded uppercase">Available</div>
              </div>

              <h4 className="text-[2.5em] font-serif leading-tight text-white mb-8">
                Jahidul Islam <br />
                <span className="text-cyan-400 italic">Riyad.</span>
              </h4>
              
              <div className="font-mono text-cyan-400/80 text-sm flex items-center mb-10">
                &gt; Full Stack Developer: 
                <span className="ml-2 border-r-2 border-cyan-400 animate-pulse pr-1 uppercase tracking-wider">
                  <TypingAnimation texts={["ASP.NET EXPERT", "WEB API EXPERT", "ANGULAR JS", "JAVASCRIPT", "AJAX", "JQUERY"]} />
                </span>
              </div>

              <p className="text-sm text-slate-400 max-w-sm mb-12 leading-relaxed font-light">
                Architecting scalable backend solutions with C# and crafting fluid frontends with AngularJS. Bridging the gap between robust logic and artistic design.
              </p>
              
              <div className="flex flex-wrap gap-6 items-center">
                <div className="flex items-center gap-6">
                  <a 
                    href="https://github.com/MDriyad017" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-slate-500 hover:text-cyan-400 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/jahidul-islam-riyad-3603282a8/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-slate-500 hover:text-cyan-400 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-5 hidden lg:block"
            >
              <div className="glass p-8 rounded-[40px] relative">
                <h3 className="text-[10px] font-black tracking-[0.3em] uppercase mb-8 text-slate-500">Core Proficiency</h3>
                <div className="space-y-6 h-[320px] overflow-y-auto pr-4 custom-scrollbar">
                  {SKILLS.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-[10px] mb-2 font-mono uppercase tracking-widest">
                        <span className="text-slate-300">{skill.name}</span>
                        <span className="text-cyan-400">{skill.level}%</span>
                      </div>
                      <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Experience Section --- */}
      <section id="experience" className="py-24 px-6 relative bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
            <div className="max-w-md">
              <h2 className="text-4xl font-serif text-white mb-4 tracking-tight underline decoration-cyan-400/20 underline-offset-8">Professional <span className="italic font-light">Journey</span></h2>
              <p className="text-xs text-slate-500 font-mono tracking-widest uppercase">Career Timeline</p>
            </div>
          </div>

          <div className="space-y-12 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-white/5">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="relative pl-12 group"
              >
                <div className="absolute left-0 top-2 w-9 h-9 glass rounded-xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all">
                   <Terminal className="w-4 h-4" />
                </div>
                
                <div className="glass p-8 rounded-[32px] group-hover:bg-white/[0.05] transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-tight">{exp.role}</h3>
                      <p className="text-cyan-400 font-mono text-[10px] tracking-widest uppercase mt-1">{exp.company}</p>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase bg-white/5 px-4 py-2 rounded-full border border-white/10">
                      {exp.period}
                    </span>
                  </div>
                  
                  <ul className="space-y-3">
                    {exp.contributions.map((item, idx) => (
                      <li key={idx} className="flex gap-4 text-xs text-slate-400 leading-relaxed group/item">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/40 group-hover/item:bg-cyan-400 transition-colors shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Projects Section --- */}
      <section id="projects" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12 border-b border-white/5 pb-8">
            <div>
              <h2 className="text-4xl font-serif text-white mb-2 tracking-tight">Featured <span className="italic font-light">Works</span></h2>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">04 SELECTED PROJECTS</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group glass p-6 rounded-3xl hover:bg-white/[0.06] transition-all duration-500"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-6 relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100"
                  />
                  <div className="absolute top-4 right-4 p-2 glass rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-4 h-4 text-white" />
                  </div>
                </div>
                
                <div className="text-[9px] font-mono text-cyan-400 mb-2 uppercase tracking-[0.2em]">{project.tech[0]}</div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{project.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-6 font-light">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(t => (
                    <span key={t} className="text-[8px] font-bold uppercase tracking-wider px-2 py-1 bg-white/5 border border-white/10 rounded-md text-slate-500">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Skills Grid (Mobile/Alternative view from theme) --- */}
      <section id="skills" className="py-24 px-6 lg:hidden">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-serif text-white mb-10">Technical <span className="italic font-light">Proficiency</span></h2>
          <div className="grid gap-6">
            {SKILLS.map((skill) => (
              <div key={skill.name} className="glass p-6 rounded-2xl">
                <div className="flex justify-between text-[10px] mb-3 font-mono uppercase tracking-widest underline decoration-cyan-400/30 underline-offset-4">
                  <span className="text-white">{skill.name}</span>
                  <span className="text-cyan-400">{skill.level}%</span>
                </div>
                <div className="h-[1px] bg-white/5">
                   <div className="h-full bg-cyan-400" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact & Vertical Accent --- */}
      <section id="contact" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <div className="lg:grid lg:grid-cols-12 gap-12 items-start">
              
              <div className="lg:col-span-8 glass p-8 md:p-12 rounded-[40px] relative overflow-hidden">
                <div className="flex flex-col md:flex-row gap-12">
                  <div className="flex-grow">
                    <h2 className="text-3xl md:text-4xl font-serif text-white mb-8">Contact</h2>
                    
                    <div className="space-y-6">
                      <div className="flex items-center gap-6 group">
                        <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all">
                          <Phone className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase mb-1">Phone No</p>
                          <a href="tel:+8801755180503" className="text-xl font-medium text-white hover:text-cyan-400 transition-colors tracking-tight">+8801755180503</a>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 group">
                        <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-black transition-all">
                          <Mail className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black tracking-widest text-slate-500 uppercase mb-1">Email Address</p>
                          <a href="mailto:jahidulislamriyad934515@gmail.com" className="text-xl font-mono text-white hover:text-cyan-400 transition-colors break-all md:break-normal">
                            jahidulislamriyad934515@gmail.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="hidden md:flex flex-col items-center justify-center gap-8 px-6 border-l border-white/5">
                    <div className="writing-vertical text-[9px] font-mono text-slate-600 tracking-[0.4em] uppercase py-4">
                      BUILD • DESIGN • DEPLOY • 2026
                    </div>
                    <div className="w-px h-24 bg-gradient-to-b from-white/20 to-transparent" />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 mt-8 lg:mt-0 space-y-6">
                <div className="glass p-8 rounded-3xl">
                  <h4 className="text-[10px] font-black tracking-widest text-slate-500 uppercase mb-4">Location</h4>
                  <p className="text-white font-serif text-xl italic">Dhaka, Bangladesh</p>
                </div>
                <div className="glass p-8 rounded-3xl">
                  <h4 className="text-[10px] font-black tracking-widest text-slate-500 uppercase mb-4">Email</h4>
                  <p className="text-white font-mono text-sm">jahidulislamriyad934515@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer Details (Design style) --- */}
      <footer className="pt-20 pb-10 px-10 relative">
         <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5 pt-10">
            <div className="flex gap-10 text-[9px] font-mono text-slate-600 uppercase tracking-widest">
              <div>STACK: .NET 8 / ANGULARJS 1.8 / SQL SERVER</div>
              <div className="hidden lg:block uppercase">STATUS: AVAILABLE FOR NEW CHALLENGES</div>
            </div>
            <div className="text-[9px] font-mono text-slate-600 tracking-widest uppercase">
              © {new Date().getFullYear()} J.I. RIYAD
            </div>
         </div>
      </footer>
    </div>
  );
}
