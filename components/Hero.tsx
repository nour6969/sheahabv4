'use client';

import React from 'react';
import Image from 'next/image';
import { motion, Variants } from 'motion/react';

export function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: "spring", 
        stiffness: 100, 
        damping: 10 
      } 
    }
  };

  const sloganString = "From Zero to Hero in Mathematics";
  const sloganCharacters = Array.from(sloganString);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center pt-20 px-4">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center z-10 text-center max-w-4xl"
      >
        {/* Glow Logo */}
        <motion.div 
          variants={itemVariants}
          className="relative w-[120px] h-[120px] mx-auto mb-[20px] rounded-full border-[2px] border-[#00F0FF] shadow-[0_0_20px_rgba(0,240,255,0.4)] bg-[rgba(0,0,0,0.5)] flex items-center justify-center p-0"
          whileHover={{ scale: 1.05, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="absolute inset-0 rounded-full bg-black"></div>
          <Image
            src="https://i.postimg.cc/nVg4Fq3R/Whats-App-Image-2026-01-05-at-08-20-43-c113e2d2.jpg"
            alt="Eng. Shehab Elebady Logo"
            fill
            className="rounded-full object-cover z-10"
            priority
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Staggered Target Name */}
        <div className="overflow-hidden mb-2">
          <motion.h1 
            variants={itemVariants}
            className="text-[40px] md:text-[64px] m-0 tracking-[-2px] font-[800] uppercase bg-[linear-gradient(to_bottom,#FFF,#00F0FF)] text-transparent bg-clip-text"
          >
            Eng. Shehab Elebady
          </motion.h1>
        </div>

        {/* Alias */}
        <motion.div variants={itemVariants} className="mb-6">
          <h2 className="text-[#00F0FF] text-[24px] tracking-[8px] mt-[-5px] font-[300] uppercase" style={{ textShadow: '0 0 10px rgba(0,240,255,0.7)' }}>
            The Math Star
          </h2>
        </motion.div>

        {/* Typing Slogan */}
        <motion.div variants={itemVariants} className="text-[18px] opacity-80 mt-[15px] italic">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.05, delayChildren: 1.5 } }
            }}
          >
            {sloganCharacters.map((char, index) => (
              <motion.span
                key={index}
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 }
                }}
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              className="inline-block w-[2px] h-[1em] bg-[var(--color-neon-cyan)] ml-1 translate-y-[2px]"
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            />
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
}
