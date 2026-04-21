'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Youtube, MessageCircle, Phone } from 'lucide-react';
import { TiltCard } from './TiltCard';

const links = [
  {
    title: "YouTube Channel",
    subtitle: "Watch Guidance Models & Exams",
    url: "https://www.youtube.com/@engshehabelebady1",
    icon: Youtube,
    color: "from-red-500 to-red-600",
    glowColor: "rgba(239,68,68,0.5)",
    delay: 0.1
  },
  {
    title: "WhatsApp Q&A Group",
    subtitle: "Join the Community for Q&A",
    url: "https://chat.whatsapp.com/EqW5kZnqCIG4i9viyVeMsb",
    icon: MessageCircle,
    color: "from-green-400 to-green-600",
    glowColor: "rgba(34,197,94,0.5)",
    delay: 0.2
  },
  {
    title: "Direct Contact",
    subtitle: "WhatsApp Open Line",
    url: "https://wa.me/201201212002",
    icon: Phone,
    color: "from-[#00F0FF] to-[#0057FF]",
    glowColor: "rgba(0,195,255,0.5)",
    delay: 0.3
  }
];

export function Links() {
  return (
    <section className="relative w-full pb-24 px-[60px] z-10 max-w-[1024px] mx-auto mt-[40px]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
        {links.map((link, idx) => {
          const Icon = link.icon;
          return (
            <motion.a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: link.delay }}
              className="block group h-full focus:outline-none"
            >
              <TiltCard className="group-hover:-translate-y-[5px]">
                {/* Background Radial Glow on Hover */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-[12px]"
                  style={{ background: `radial-gradient(circle at center, ${link.glowColor} 0%, transparent 70%)` }}
                />
                
                <div className="relative text-[32px] mb-[15px] text-[#00F0FF] z-10 flex items-center justify-center">
                  <Icon className="w-8 h-8" strokeWidth={1.5} />
                  {/* YouTube hover play icon reveal mechanism */}
                  {link.title === "YouTube Channel" && (
                    <div className="absolute inset-0 bg-red-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 rounded-full scale-125">
                      <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                  )}
                </div>
                
                <h3 className="text-[16px] font-[700] mb-[8px] text-white z-10 relative">{link.title}</h3>
                <p className="text-[12px] text-[#888] leading-[1.4] z-10 relative">{link.subtitle}</p>
              </TiltCard>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
