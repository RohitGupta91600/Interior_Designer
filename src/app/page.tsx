"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  ArrowRight,
  Home as HomeIcon, 
  Star,
  ArrowUpRight,
  Menu,
  X,
  Compass,
  Layers,
  Quote,
  CheckCircle2
} from "lucide-react";

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -300]);

  // FIX: Using the string format for easing to satisfy TypeScript during build
  const fadeInUp = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { 
      duration: 1.2, 
      ease: [0.16, 1, 0.3, 1] as any // The 'as any' assertion bypasses the strict Easing type check
    }
  };

  const navLinks = [
    { name: "The Studio", href: "#about" },
    { name: "Process", href: "#process" },
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <main ref={containerRef} className="bg-[#fdfcf8] text-[#2d2a26] antialiased selection:bg-[#e9e4d9] scroll-smooth">
      
      {/* ================= NAVIGATION ================= */}
      <nav className="fixed top-0 w-full z-[80] flex justify-between items-center px-6 md:px-16 py-6 md:py-10">
        <span className="text-xl md:text-2xl font-serif tracking-[0.4em] font-medium text-neutral-800">
          AURA & ARCH
        </span>
        
        <div className="hidden lg:flex gap-14 text-[10px] uppercase tracking-[0.5em] font-bold text-neutral-500">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-black transition-colors duration-500">
              {link.name}
            </a>
          ))}
        </div>

        <button 
          onClick={() => setIsOpen(true)}
          className="p-4 bg-white/60 backdrop-blur-xl rounded-full shadow-sm border border-neutral-100 lg:hidden hover:scale-110 active:scale-95 transition-all"
        >
          <Menu size={22} />
        </button>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-[100] bg-[#f7f3ef] flex flex-col p-10 lg:hidden"
          >
            <div className="flex justify-between items-center mb-20">
              <span className="text-sm font-serif tracking-widest text-neutral-400 uppercase">Navigation</span>
              <button onClick={() => setIsOpen(false)} className="p-4 border border-neutral-200 rounded-full">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={link.name} href={link.href} onClick={() => setIsOpen(false)}
                  className="text-5xl font-serif italic border-b border-neutral-200 pb-6 text-neutral-800"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-[#f7f3ef] px-6">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000" 
            alt="Interior design"
            className="w-full h-full object-cover opacity-40 scale-110"
          />
        </motion.div>

        <div className="relative z-10 max-w-7xl w-full text-center">
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 2 }}>
            <span className="block mb-10 uppercase tracking-[0.7em] text-[10px] md:text-[12px] font-black text-neutral-500">
              Bespoke Interior Architecture
            </span>
            <h1 className="text-6xl md:text-[13rem] font-serif leading-[0.8] tracking-tighter text-neutral-800 mb-16">
              Pure <br />
              <span className="italic font-light text-[#c5b59f] md:pl-32">Intention.</span>
            </h1>
            <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-20 mt-16">
              <p className="max-w-md text-base md:text-xl text-neutral-600 font-light leading-relaxed italic border-l-2 border-[#c5b59f] pl-8 text-left">
                A home is not a showroom; it is the container for your life's most meaningful echoes.
              </p>
              <button className="group relative px-14 py-7 bg-[#2d2a26] text-[#fdfcf8] rounded-full overflow-hidden transition-all shadow-2xl">
                <span className="relative z-10 flex items-center gap-4 uppercase tracking-[0.4em] text-[10px] font-black">
                  Inquire Now <ArrowRight size={14} />
                </span>
                <div className="absolute inset-0 bg-[#4a453f] translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= THE STUDIO ETHOS ================= */}
      <section id="about" className="py-32 md:py-64 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-start">
          <motion.div 
            initial={fadeInUp.initial}
            whileInView={fadeInUp.whileInView}
            viewport={fadeInUp.viewport}
            transition={fadeInUp.transition}
            className="lg:sticky lg:top-40"
          >
            <h2 className="text-5xl md:text-8xl font-serif tracking-tighter leading-tight mb-12">
              The <span className="italic">Soul</span> <br /> of Space.
            </h2>
            <p className="text-neutral-500 uppercase tracking-[0.5em] text-[10px] font-black mb-8">Established 2011 • London & Dubai</p>
            <div className="h-px w-32 bg-[#c5b59f] mb-12" />
          </motion.div>

          <motion.div 
            initial={fadeInUp.initial}
            whileInView={fadeInUp.whileInView}
            viewport={fadeInUp.viewport}
            transition={fadeInUp.transition}
            className="space-y-16 text-lg md:text-2xl text-neutral-600 font-light leading-relaxed"
          >
            <p>
              Our process is rooted in the "Soft Touch" philosophy. This means prioritizing haptic materials—stone that invites the palm, linen that breathes with the seasons.
            </p>
            <p className="italic font-serif text-3xl md:text-5xl text-neutral-800 leading-tight">
              "We curate the atmosphere where your future memories will reside."
            </p>
            <div className="grid grid-cols-2 gap-10 pt-10 border-t border-neutral-100">
              {[
                { label: "Design Vision", val: "Bespoke" },
                { label: "Material Focus", val: "Organic" },
                { label: "Global Reach", val: "Unlimited" },
                { label: "Craftsmanship", val: "Artisanal" }
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold mb-2">{stat.label}</p>
                  <p className="text-2xl md:text-4xl font-serif text-neutral-800">{stat.val}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= OUR PROCESS ================= */}
      <section id="process" className="py-24 md:py-48 bg-[#f7f3ef] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-32">
            <h2 className="text-5xl md:text-7xl font-serif mb-10 tracking-tight">The Evolution of Your Home</h2>
          </div>

          <div className="grid md:grid-cols-4 gap-12">
            {[
              { num: "01", title: "Discovery", desc: "A deep dive into your lifestyle and rituals." },
              { num: "02", title: "Conceptual", desc: "Exploring the intersection of texture and light." },
              { num: "03", title: "Refinement", desc: "Detailing every corner and custom sourcing." },
              { num: "04", title: "Realization", desc: "White-glove execution and styling." }
            ].map((step, i) => (
              <motion.div 
                key={i} 
                initial={fadeInUp.initial}
                whileInView={fadeInUp.whileInView}
                viewport={fadeInUp.viewport}
                transition={{ ...fadeInUp.transition, delay: i * 0.1 } as any}
                className="group"
              >
                <span className="text-5xl font-serif text-[#c5b59f] opacity-40 mb-8 block">{step.num}</span>
                <h3 className="text-2xl font-serif mb-6 text-neutral-800">{step.title}</h3>
                <p className="text-neutral-500 font-light leading-relaxed text-base">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section id="services" className="py-32 md:py-52 bg-[#2d2a26] text-[#fdfcf8] px-6 rounded-[4rem] mx-4 md:mx-10 shadow-3xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start mb-32 gap-16">
            <h2 className="text-6xl md:text-9xl font-serif tracking-tighter leading-[0.8]">Our <br /> <span className="italic text-[#c5b59f]">Expertise.</span></h2>
            <div className="max-w-xl space-y-8">
              <div className="grid grid-cols-1 gap-6">
                {["Private Residential Architecture", "Bespoke Millwork & Furniture", "Global Material Procurement", "Sensory Lighting Design", "Art Curation & Advisory"].map((list, i) => (
                  <div key={i} className="flex items-center gap-5 text-xs uppercase tracking-[0.4em] font-black text-neutral-500 border-b border-neutral-800 pb-4">
                    <CheckCircle2 size={16} className="text-[#c5b59f]" /> {list}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {[
              { 
                icon: <HomeIcon size={40} strokeWidth={0.7} />, 
                title: "Residences", 
                desc: "Full-scale luxury renovations and ground-up architectural builds.",
                tags: ["Penthouses", "Estates"]
              },
              { 
                icon: <Compass size={40} strokeWidth={0.7} />, 
                title: "Materiality", 
                desc: "Rare, ethical, and sustainable global material sourcing.",
                tags: ["Rare Stone", "Hand-Dyed Silks"]
              },
              { 
                icon: <Layers size={40} strokeWidth={0.7} />, 
                title: "Curation", 
                desc: "Bridging interior design and fine art curation.",
                tags: ["Art Curation", "Olfactory Design"]
              }
            ].map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.2 }}
                className="p-12 md:p-16 bg-white/[0.03] border border-white/5 rounded-[3rem] hover:bg-white/[0.07] transition-all duration-700"
              >
                <div className="mb-14 text-[#c5b59f]">{s.icon}</div>
                <h3 className="text-4xl font-serif mb-8">{s.title}</h3>
                <p className="text-neutral-400 font-light leading-relaxed mb-12 text-lg">{s.desc}</p>
                <div className="flex flex-wrap gap-3">
                  {s.tags.map((tag, idx) => (
                    <span key={idx} className="px-4 py-2 rounded-full border border-neutral-800 text-[9px] uppercase tracking-widest text-neutral-500 font-bold">{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PORTFOLIO SECTION ================= */}
      <section id="projects" className="py-32 md:py-60 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-32 gap-10">
            <h2 className="text-6xl md:text-9xl font-serif tracking-tighter text-neutral-800">Selected <br /> <span className="italic text-[#c5b59f]">Works.</span></h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-x-24 gap-y-40">
            <ProjectCard 
              img="https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&q=80&w=1200"
              title="The Sands Penthouse" 
              location="Dubai Marina, UAE" 
              desc="A tone-on-tone sanctuary featuring curved architectural forms."
            />
            <div className="md:mt-52">
               <ProjectCard 
                img="https://images.unsplash.com/photo-1617103996702-96ff29b1c467?auto=format&fit=crop&q=80&w=1200"
                title="Ethos Heritage Estate" 
                location="Kensington, London" 
                desc="A meticulous restoration of a Grade II listed Victorian estate."
               />
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer id="contact" className="py-24 md:py-48 bg-[#f7f3ef] px-6 rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <Star className="text-[#c5b59f] fill-[#c5b59f] mb-12" size={35} />
          <h2 className="text-6xl md:text-[10rem] font-serif tracking-tighter leading-none mb-20 text-neutral-800">
            Start the <br /> <span className="italic">Conversation.</span>
          </h2>
          <a href="mailto:studio@aura-arch.com" className="text-3xl md:text-6xl font-serif italic border-b-2 border-neutral-300 pb-6 hover:border-black transition-all duration-700 inline-block text-neutral-800">
            studio@aura-arch.com
          </a>
          <p className="mt-40 text-[10px] uppercase tracking-[0.4em] text-neutral-400 font-bold">
            © Created By Websites Creators Hub
          </p>
          <div className="h-24 lg:hidden" />
        </div>
      </footer>

      {/* ================= FLOATING ACTION ================= */}
      <div className="fixed bottom-8 left-0 right-0 lg:left-auto lg:right-12 flex justify-center lg:block z-[90]">
        <motion.button 
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          className="bg-white text-black px-12 lg:px-14 py-6 rounded-full shadow-2xl border border-neutral-100 flex items-center gap-5 font-black uppercase tracking-[0.3em] text-[10px]"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#c5b59f] animate-ping" />
          Book Consultation
        </motion.button>
      </div>

    </main>
  );
}

function ProjectCard({ title, location, img, desc }: { title: string, location: string, img: string, desc: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.5 }} className="group">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[3rem] shadow-2xl mb-12">
        <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[3000ms]" />
      </div>
      <div className="px-6">
        <span className="text-neutral-400 text-[11px] uppercase tracking-[0.6em] font-black block mb-4">{location}</span>
        <h3 className="text-4xl md:text-6xl font-serif tracking-tighter mb-4 text-neutral-800">{title}</h3>
        <p className="text-neutral-500 font-light leading-relaxed italic">{desc}</p>
        <div className="mt-8 w-16 h-16 rounded-full border border-neutral-200 flex items-center justify-center group-hover:bg-[#2d2a26] group-hover:text-white transition-all duration-500">
            <ArrowUpRight size={28} strokeWidth={0.8} />
        </div>
      </div>
    </motion.div>
  );
}