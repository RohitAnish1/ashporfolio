"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, Terminal, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const { skills } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI & Machine Learning':
        return <Brain className="h-5 w-5 text-primary" />;
      case 'Healthcare Technology':
        return <Heart className="h-5 w-5 text-red-500" />;
      case 'Software Development':
        return <Terminal className="h-5 w-5 text-secondary" />;
      case 'Embedded Systems':
        return <Cpu className="h-5 w-5 text-accent" />;
      default:
        return <Brain className="h-5 w-5 text-primary" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-card-bg/25">
      
      {/* Background Decorators */}
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl">Technical Competencies</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
          <p className="text-sm text-foreground/60 max-w-xl mx-auto mt-4">
            An intersection of biomedical systems engineering, artificial intelligence diagnostics, and embedded firmware design.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {skills.map((group, groupIdx) => (
            <motion.div
              key={groupIdx}
              variants={cardVariants}
              className="p-6 rounded-3xl glass border border-card-border/60 hover:shadow-lg transition-all flex flex-col gap-4"
            >
              
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-card-border pb-3">
                <div className="p-2 rounded-xl bg-card-border/60">
                  {getCategoryIcon(group.category)}
                </div>
                <h3 className="font-display font-bold text-base md:text-lg">
                  {group.category}
                </h3>
              </div>

              {/* Badges Flow */}
              <div className="flex flex-wrap gap-2.5 mt-2">
                {group.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-4 py-2 text-xs md:text-sm font-semibold rounded-xl bg-background border border-card-border text-foreground/80 hover:text-primary hover:border-primary/30 hover:shadow-sm cursor-default transition-all flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary group-hover:bg-primary transition-colors" />
                    {skill}
                  </motion.div>
                ))}
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
