'use client';

import React from 'react';
import { motion } from 'motion/react';
import { TiltCard } from './TiltCard';

export function About() {
  return (
    <section className="relative w-full min-h-screen py-24 px-6 md:px-12 flex items-center justify-center z-10">
      <div className="max-w-[700px] w-full mx-auto grid grid-cols-1 gap-8 items-center bg-[rgba(255,255,255,0.03)] border-l-[4px] border-[#0057FF] p-[25px] backdrop-blur-[5px]">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-2"
        >
          <div className="text-[12px] uppercase tracking-[2px] text-[#0057FF] font-[700] mb-[10px]">
            Analytical Approach
          </div>
          <p className="leading-[1.6] text-[15px] m-0 text-[#CCC]">
            B.Sc. in Computer Engineering. Mathematics Instructor merging engineering logic with pure calculus. Simplifying the most complex variables into logical pathways for the next generation of problem solvers.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
