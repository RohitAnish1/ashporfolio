"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Microscope, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Timeline() {
  const { timeline } = portfolioData;

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 70,
        damping: 15,
        duration: 0.6
      }
    }
  };

  const getIcon = (category: string) => {
    switch (category) {
      case 'work':
        return <Briefcase className="h-4 w-4 text-primary" />;
      case 'education':
        return <GraduationCap className="h-4 w-4 text-secondary" />;
      case 'research':
        return <Microscope className="h-4 w-4 text-accent" />;
      default:
        return <Award className="h-4 w-4 text-primary" />;
    }
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      
      {/* Background Decorators */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="font-display font-bold text-3xl md:text-4xl">Experience & Research Journey</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
          <p className="text-sm text-foreground/60 max-w-xl mx-auto mt-4">
            A chronicle of academic milestones, medical software engineering, research fellowships, and clinical training.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l-2 border-card-border/80 ml-4 md:ml-32 flex flex-col gap-16">
          {timeline.map((entry, index) => (
            <div key={entry.id} className="relative">
              
              {/* Timeline Bullet Node */}
              <div className="absolute left-[-21px] top-1.5 p-2 rounded-xl bg-background border-2 border-card-border shadow-md flex items-center justify-center z-10 hover:border-primary transition-colors">
                {getIcon(entry.category)}
              </div>

              {/* Sidebar Period (Desktop only) */}
              <div className="hidden md:block absolute left-[-160px] top-2.5 w-32 text-right">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest block">
                  {entry.period}
                </span>
                <span className="text-[10px] text-foreground/40 font-mono block mt-1 uppercase">
                  {entry.category}
                </span>
              </div>

              {/* Content Card */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={cardVariants}
                className="ml-8 md:ml-12 p-6 rounded-2xl glass hover:border-primary/20 transition-all flex flex-col gap-3"
              >
                
                {/* Header info */}
                <div>
                  <span className="md:hidden text-xs font-bold text-secondary uppercase tracking-wider block mb-1">
                    {entry.period} • {entry.category}
                  </span>
                  
                  <h3 className="font-display font-bold text-lg md:text-xl">
                    {entry.role}
                  </h3>
                  
                  <span className="text-sm font-semibold text-primary/95 mt-0.5 block">
                    {entry.organization}
                  </span>
                </div>

                {/* Description bullet list */}
                <ul className="flex flex-col gap-2 mt-2">
                  {entry.description.map((bullet, idx) => (
                    <li key={idx} className="text-xs md:text-sm text-foreground/75 leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary/80 mt-2 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

              </motion.div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
