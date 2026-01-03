"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { 
  Facebook, 
  Github, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Clapperboard, 
  Film, 
  Aperture,
  ArrowUpRight,
  MonitorPlay
} from "lucide-react";
import GlassmorphismCard from "@/components/glassmorphism-card"; 
// Assuming CTASection exists, otherwise replace with simple div
import CTASection from "@/components/CTASection"; 

// --- Components ---

const SocialLink = ({ href, icon: Icon, label }: { href: string; icon: any; label: string }) => (
  <Link 
    href={href} 
    target="_blank"
    className="group flex items-center justify-center w-12 h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white hover:border-white transition-all duration-300"
    aria-label={label}
  >
    <Icon size={20} className="text-gray-400 group-hover:text-black transition-colors" />
  </Link>
);

const StatBox = ({ label, value }: { label: string; value: string }) => (
  <div className="text-center px-6 py-4 border-r border-white/10 last:border-0">
    <h4 className="text-3xl font-bold text-white mb-1">{value}</h4>
    <p className="text-xs text-gray-500 uppercase tracking-widest">{label}</p>
  </div>
);

const TimelineItem = ({ year, role, company, desc, delay }: { year: string, role: string, company: string, desc: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="relative pl-8 pb-12 border-l border-white/10 last:pb-0"
  >
    <div className="absolute left-[-5px] top-0 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
    <span className="text-xs font-mono text-gray-500 mb-2 block">{year}</span>
    <h3 className="text-xl font-bold text-white mb-1">{role}</h3>
    <p className="text-sm text-blue-400 font-medium mb-3">{company}</p>
    <p className="text-gray-400 text-sm leading-relaxed max-w-md">{desc}</p>
  </motion.div>
);

export default function AboutPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white relative overflow-hidden selection:bg-white/20 selection:text-white">
      
      {/* 🎞️ CINEMATIC GRAIN OVERLAY */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* 🔦 AMBIENT LIGHTING */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        
        {/* --- HERO HEADER --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center relative"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs font-medium text-gray-400 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            OPEN FOR COLLABORATION
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-[0.9] mb-8">
            BEHIND THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-600">
              LENS & EDIT
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Hey there, I'm Shubham a passionate Video Editor and Motion Graphics 
            Designer with a deep love for storytelling through visuals.
    
          </p>
        </motion.div>


        {/* --- MAIN GRID LAYOUT --- */}
        <div className="grid lg:grid-cols-12 gap-8 mb-32">
          
          {/* LEFT: PROFILE CARD (Sticky) */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <GlassmorphismCard className="p-0 overflow-hidden bg-zinc-900/40 border-zinc-800">
                <div className="relative aspect-[4/5] w-full grayscale hover:grayscale-0 transition-all duration-700 ease-in-out group">
                  <Image
                    src="/shubh.jpg"
                    alt="Shubham Phadtare"
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                  
                  <div className="absolute bottom-6 left-6 right-6">
                    <h2 className="text-3xl font-bold text-white">Shubham <br/> Phadtare</h2>
                    <p className="text-sm text-gray-300 mt-2 flex items-center gap-2">
                      <Clapperboard size={14} /> Editor
                      <span className="w-1 h-1 bg-gray-500 rounded-full" />
                      <Aperture size={14} /> Cinematographer
                    </p>
                  </div>
                </div>

                <div className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-md">
                  <div className="flex justify-between items-center gap-2">
                    <SocialLink href="https://linkedin.com/" icon={Linkedin} label="LinkedIn" />
                    <SocialLink href="https://instagram.com/" icon={Instagram} label="Instagram" />
                    <SocialLink href="https://facebook.com/" icon={Facebook} label="Facebook" />
                    <SocialLink href="https://youtube.com/" icon={Youtube} label="YouTube" />
                    <SocialLink href="https://github.com/" icon={Github} label="GitHub" />
                  </div>
                </div>
              </GlassmorphismCard>
            </motion.div>
          </div>

          {/* RIGHT: CONTENT SCROLL */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. The Narrative */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <GlassmorphismCard className="p-8 md:p-12 bg-zinc-900/30 border-zinc-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                   <Film size={120} />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="w-8 h-[2px] bg-white"></span>
                  My Journey 
                </h3>
                
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-light">
                  <p>
                    <span className="text-white font-medium">I’m Shubham Dnyaneshwar Phadtare, a video editor and cinematographer 
                      who believes that strong stories come before gear, trends, or effects.</span> I began my journey through editing, 
                      learning how pacing and sound shape emotion, and gradually moved behind the camera to tell stories visually.
                  </p>
                  
                </div>

                {/* Quick Stats Row */}
                <div className="grid grid-cols-2 mt-10 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm">
                  <StatBox label="Experience" value="2+ Years" />
                  <StatBox label="Projects" value="50+" />
                </div>
              </GlassmorphismCard>
            </motion.div>

            {/* 2. Professional Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 md:p-12 rounded-3xl border border-white/5 bg-zinc-900/20 backdrop-blur-sm"
            >
              <h3 className="text-2xl font-bold text-white mb-10 flex items-center gap-3">
                <span className="w-8 h-[2px] bg-blue-500"></span>
                Production Log
              </h3>
              
              <div className="ml-2">
                <TimelineItem 
                  year="2024 - Present"
                  role="Video Editor"
                  company="IPix Movies & Content Studio"
                  desc="Lead editor for digital content. Responsible for color grading, sound design, and final delivery for cross-platform campaigns."
                  delay={0.1}
                />
                <TimelineItem 
                  year="2023 (4 Mos)"
                  role="Video Editing Intern"
                  company="IIEDM"
                  desc="Focused on short-form brand content and marketing assets. Improved workflow efficiency for the creative team."
                  delay={0.2}
                />
                <TimelineItem 
                  year="2021 - 2023"
                  role="Freelance Creator"
                  company="Self Employed"
                  desc="Directed, shot, and edited music videos and corporate interviews. Built a foundation in end-to-end production."
                  delay={0.3}
                />
              </div>
            </motion.div>

             {/* 3. Tech Stack / Tools */}
             

          </div>
        </div>
  


   {/* --- BRANDS MARQUEE --- */}

{/* --- Trusted by Brands Static Grid --- */}
{/* --- Trusted by Brands Static Grid --- */}
<div className="w-full max-w-7xl mx-auto mt-32 mb-32 bg-zinc-900/40 border border-white/10 rounded-3xl py-20 px-10 text-center backdrop-blur-xl">

  <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
    Trusted by Brands
  </h3>
  <p className="text-gray-400 text-base md:text-lg">
    Brands that have appeared in my frames
  </p>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-14 mt-16 place-items-center">
    {[
      { name: "Sony", src: "/companies/sonylogo.png" },
      { name: "PlayStation", src: "/companies/playstationlogo.png" },
      { name: "DJI", src: "/companies/djilogo.png" },
      { name: "BMW", src: "/companies/bmwlogo.png" },
      
    ].map((brand, i) => (
      <div key={i} className="flex flex-col items-center gap-4">
        <div className="relative w-28 h-28 md:w-32 md:h-32 opacity-80 hover:opacity-100 hover:scale-[1.15] transition-all duration-300">
          <Image
            src={brand.src}
            alt={brand.name}
            fill
            className={`object-contain drop-shadow-lg ${
              ["Sony", "BMW"].includes(brand.name)
                ? "invert brightness-150"
                : ""
            }`}
          />
        </div>
        <p className="text-sm md:text-base text-gray-300 font-medium tracking-wide">
          {brand.name}
        </p>
      </div>
    ))}
  </div>

  <p className="text-gray-500 text-sm italic mt-12">...and more</p>
</div>





        {/* --- FOOTER CTA --- */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="relative"
        >
          {/* If you have a specific CTA component, use it, otherwise style this wrapper */}
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-b from-zinc-900 to-black p-12 md:p-24 text-center">
             
             {/* Background Glow */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-white/5 blur-[100px] rounded-full pointer-events-none" />

             <h2 className="relative z-10 text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
               READY TO ROLL?
             </h2>
             <p className="relative z-10 text-xl text-gray-400 mb-10 max-w-xl mx-auto">
               From concept to final cut, let's create a visual experience that resonates.
             </p>
             
             <Link href="/contact" className="relative z-10 inline-flex items-center gap-3 bg-white text-black font-bold px-10 py-5 rounded-full hover:scale-105 transition-transform duration-300">
               <MonitorPlay size={20} />
               Start A Project
             </Link>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
