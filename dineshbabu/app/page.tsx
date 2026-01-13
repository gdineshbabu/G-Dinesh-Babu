"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Linkedin, Phone, ExternalLink, 
  Code2, Smartphone, Globe, Database, Cpu, 
  Briefcase, GraduationCap, Send, MapPin, CheckCircle2,
  ChevronLeft, ChevronRight
} from 'lucide-react';

// --- DATA ---
const PROJECTS = [
  {
    title: "Skin Laundry",
    tech: ["Next.js", "TypeScript", "Zenoti API", "Builder.io"],
    desc: "Built a responsive e-commerce and booking platform, integrating Zenoti API for appointments and Builder.io for dynamic content management. Delivered a seamless user experience with fast, intuitive design.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=1200",
    link: "#"
  },
  {
    title: "Code Yaan.com",
    tech: ["Next.js", "Firebase", "AWS", "AI LLM"],
    desc: "Designed a customizable, shareable website-building app using Next.js and Firebase for real-time data handling. Empowered users to create and manage dynamic data effortlessly.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
    link: "#"
  },
  {
    title: "LiftoffHub Internal Portal",
    tech: ["Next.js", "React Native", "Tailwind CSS"],
    desc: "Created a web and mobile portal to manage employee data, ensuring a consistent and accessible experience across devices. Built with Next.js and React Native for seamless cross-device use.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    link: "#"
  },
  {
    title: "QuickForm.io",
    tech: ["Next.js", "TypeScript", "Firebase"],
    desc: "Designed a customizable, shareable form-building app using Next.js and Firebase for real-time data handling. Empowered users to create and manage dynamic forms effortlessly.",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1200",
    link: "#"
  }
];

const SKILL_CARDS = [
  { name: "Next.js", exp: "2 Years", icon: <Globe size={20}/> },
  { name: "React Native", exp: "2 Years", icon: <Smartphone size={20}/> },
  { name: "React Js", exp: "2 Years", icon: <Globe size={20}/> },
  { name: "Python", exp: "1 Year", icon: <Database size={20}/> },
  { name: "JavaScript", exp: "2 Years", icon: <CheckCircle2 size={20}/> },
  { name: "TypeScript", exp: "2 Years", icon: <Code2 size={20}/> },
  { name: "HTML5", exp: "3 Years", icon: <Globe size={20}/> },
  { name: "CSS3", exp: "3 Years", icon: <Globe size={20}/> },
  { name: "Tailwind CSS", exp: "2 Years", icon: <CheckCircle2 size={20}/> },
  { name: "SQL", exp: "1 Year", icon: <Database size={20}/> },
  { name: "AWS", exp: "1 Year", icon: <Cpu size={20}/> },
  { name: "Java", exp: "1 Year", icon: <Code2 size={20}/> },
];

// --- COMPONENTS ---

const Hero = () => (
  <section className="relative pt-20 pb-24 flex flex-col md:flex-row items-center gap-12 min-h-[75vh]">
    <div className="flex-1 text-center md:text-left">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="inline-block mb-6 px-4 py-1 border border-blue-500/30 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium"
      >
        Frontend Developer @ LiftOff
      </motion.div>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-6 leading-tight"
      >
        G DINESH <span className="text-blue-500">BABU</span>
      </motion.h1>
      <p className="max-w-xl text-zinc-400 text-lg leading-relaxed mb-8">
        Building responsive and scalable web and mobile applications with 2 years of hands-on experience in **ReactJS, React Native, and Next.js**.
      </p>
      <div className="flex gap-4 justify-center md:justify-start">
        <a href="mailto:gdineshbabu607@gmail.com" className="px-8 py-3 bg-blue-600 rounded-full font-bold hover:bg-blue-700 transition-all cursor-pointer">Hire Me</a>
        <a href="#projects" className="px-8 py-3 border border-zinc-700 rounded-full font-bold hover:bg-zinc-800 transition-all cursor-pointer">View Work</a>
      </div>
    </div>

    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-64 h-64 md:w-100 md:h-100"
    >
      <div className="absolute inset-0 bg-blue-500 blur-[60px] opacity-20 animate-pulse" />
      <div className="relative w-full h-full rounded-full border-2 border-zinc-800 overflow-hidden bg-zinc-900 group cursor-pointer">
        <img 
          src="https://i.ibb.co/20bS7bSz/myimage.jpg" 
          alt="G Dinesh Babu" 
          className="w-full h-full object-cover transition-all duration-500"
        />
      </div>
    </motion.div>
  </section>
);

const Experience = () => (
  <section className="py-24 border-t border-zinc-900">
    <div className="grid md:grid-cols-2 gap-20">
      <div>
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-3 text-white tracking-tight">
          <Briefcase className="text-blue-500"/> Professional Experience
        </h2>
        <div className="border-l-2 border-zinc-800 pl-8 space-y-12">
          <div className="relative">
            <div className="absolute -left-[41px] top-1 w-5 h-5 bg-blue-500 rounded-full border-4 border-zinc-950 shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
            <h4 className="text-xl font-bold uppercase tracking-tight text-white">Frontend Developer</h4>
            <p className="text-blue-500 font-bold text-sm mb-4">LiftOff • 10/06/2024 - Present</p>
            <ul className="text-zinc-400 text-sm space-y-3 list-disc ml-4">
              <li>Designed and developed scalable web and mobile applications using ReactJS, NextJS, and React Native.</li>
              <li>Integrated third-party services like Zenoti for bookings and Builder.io for CMS.</li>
              <li>Collaborated closely with backend developers and designers for efficient feature implementation.</li>
            </ul>
          </div>
        </div>
      </div>
      <div>
        <h2 className="text-3xl font-bold mb-10 flex items-center gap-3 text-white tracking-tight">
          <GraduationCap className="text-blue-500"/> Education
        </h2>
        <div className="space-y-10 border-l-2 border-zinc-800 pl-8 ml-0">
          <div>
            <h4 className="font-bold text-white text-lg">Bachelor Of Technology (B.Tech)</h4>
            <p className="text-zinc-500 text-sm italic">Mother Theresa Institute of Engineering and Technology</p>
            <p className="text-blue-500 font-bold mt-1">CSE - 79% (2020 - 2024)</p>
          </div>
          <div>
            <h4 className="font-bold text-white text-lg">Intermediate (MPC)</h4>
            <p className="text-zinc-500 text-sm italic">Mother Theresa Junior College</p>
            <p className="text-blue-500 font-bold mt-1">9.2 CGPA (2018 - 2020)</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Skills = () => (
  <section className="py-24 border-t border-zinc-900">
    <h2 className="text-3xl font-bold mb-12 text-center text-white tracking-tight">Technical Stack</h2>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {SKILL_CARDS.map((skill, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.05, backgroundColor: "rgba(39, 39, 42, 0.8)" }}
          className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl text-center flex flex-col items-center gap-3 transition-colors cursor-pointer group"
        >
          <div className="text-zinc-500 group-hover:text-blue-500 transition-colors">{skill.icon}</div>
          <div className="font-bold text-white">{skill.name}</div>
          <div className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{skill.exp}</div>
        </motion.div>
      ))}
    </div>
  </section>
);

const ProjectCarousel = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="projects" className="py-24 border-t border-zinc-900 overflow-hidden min-h-screen flex flex-col justify-center">
      <div className="flex justify-between items-center mb-16">
        <div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic">Projects</h2>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIndex(index === 0 ? PROJECTS.length - 1 : index - 1)}
            className="p-4 rounded-full border border-zinc-800 hover:bg-zinc-900 transition-all cursor-pointer text-white"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={() => setIndex((index + 1) % PROJECTS.length)}
            className="p-4 rounded-full border border-zinc-800 hover:bg-zinc-900 transition-all cursor-pointer text-white"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row gap-12 items-center w-full"
          >
            {/* Content Left */}
            <div className="w-full md:w-1/2 space-y-8 text-center md:text-left">
              <div className="space-y-4">
                <h3 className="text-5xl md:text-7xl font-black text-white leading-none">{PROJECTS[index].title}</h3>
                <p className="text-zinc-400 text-lg md:text-xl leading-relaxed">
                  {PROJECTS[index].desc}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {PROJECTS[index].tech.map((t) => (
                  <span key={t} className="px-4 py-1.5 rounded-md bg-zinc-900 text-zinc-300 text-xs font-bold border border-zinc-800 tracking-wider">
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-4">
                <a 
                  href={PROJECTS[index].link} 
                  className="inline-flex items-center gap-3 text-blue-500 font-black text-xl hover:text-white transition-all cursor-pointer group uppercase tracking-widest"
                >
                  View Live <ExternalLink size={22} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Image Right */}
            <div className="w-full md:w-1/2 h-[350px] md:h-[550px] rounded-[2rem] overflow-hidden border border-zinc-800 relative group cursor-pointer shadow-2xl">
              <img 
                src={PROJECTS[index].image} 
                alt={PROJECTS[index].title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Bars */}
      <div className="flex justify-center md:justify-start gap-3 mt-16">
        {PROJECTS.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setIndex(i)}
            className={`h-1.5 transition-all duration-500 rounded-full cursor-pointer ${i === index ? 'w-24 bg-blue-500' : 'w-8 bg-zinc-800 hover:bg-zinc-700'}`} 
          />
        ))}
      </div>
    </section>
  );
};

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-blue-500/30 font-sans">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-blue-600/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[800px] h-[800px] bg-indigo-600/5 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <nav className="flex justify-between items-center py-10">
          <div className="text-3xl font-black italic tracking-tighter cursor-pointer text-white">DB.</div>
          <div className="flex gap-8 items-center">
            <a href="https://github.com/gdineshbabu" target="_blank" className="text-zinc-500 hover:text-white transition-colors cursor-pointer"><Github size={22}/></a>
            <a href="https://www.linkedin.com/in/dinesh-babu-g-98bbb0257/" target="_blank" className="text-zinc-500 hover:text-white transition-colors cursor-pointer"><Linkedin size={22}/></a>
            <a href="mailto:gdineshbabu607@gmail.com" className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-black hover:bg-blue-500 hover:text-white transition-all cursor-pointer">START A PROJECT</a>
          </div>
        </nav>

        <Hero />
        <ProjectCarousel />
        <Experience />
        <Skills />

        <footer className="py-24 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-2 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-zinc-400 font-medium">
              <MapPin size={18} className="text-blue-500" /> Bengaluru, Karnataka - 560037
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-zinc-400 font-medium">
              <Phone size={18} className="text-blue-500" /> +91 9182595607
            </div>
          </div>
          <div className="text-zinc-500 text-sm font-medium">
            © 2026 G DINESH BABU • BUILT WITH NEXT.JS 15
          </div>
        </footer>
      </div>
    </div>
  );
}
