"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FolderHeart, Award, Stethoscope, Activity } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Single counter item that increments when in view
function CounterItem({ value, suffix, label, iconName, delay }: { value: number; suffix: string; label: string; iconName: string; delay: number }) {
  const [currentVal, setCurrentVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const duration = 1500; // ms
    const end = value;
    if (end === 0) return;

    const stepTime = Math.max(Math.floor(duration / end), 20);
    
    // Stagger start delay
    const timeout = setTimeout(() => {
      const timer = setInterval(() => {
        start += 1;
        setCurrentVal(start);
        if (start >= end) {
          clearInterval(timer);
        }
      }, stepTime);
      return () => clearInterval(timer);
    }, delay * 200);

    return () => clearTimeout(timeout);
  }, [inView, value, delay]);

  const getIcon = (name: string) => {
    const classStyle = "h-7 w-7 text-primary animate-pulse-slow";
    switch (name) {
      case 'FolderHeart':
        return <FolderHeart className={classStyle} />;
      case 'Award':
        return <Award className={classStyle} />;
      case 'Stethoscope':
        return <Stethoscope className={classStyle} />;
      case 'Activity':
        return <Activity className={classStyle} />;
      default:
        return <Activity className={classStyle} />;
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay * 0.1, type: 'spring', stiffness: 80 }}
      className="p-6 rounded-3xl glass border border-card-border/60 flex flex-col items-center gap-4 text-center shadow-md relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full pointer-events-none" />
      
      <div className="p-3 bg-primary-glow border border-primary/20 rounded-2xl">
        {getIcon(iconName)}
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-display font-extrabold text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
          {currentVal}{suffix}
        </span>
        <span className="text-xs sm:text-sm font-semibold text-foreground/80 leading-snug">
          {label}
        </span>
      </div>
    </motion.div>
  );
}

export default function ImpactMetrics() {
  const { metrics } = portfolioData;

  return (
    <section className="py-20 relative overflow-hidden bg-card-bg/10">
      
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {metrics.map((metric, index) => (
            <CounterItem
              key={index}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
              iconName={metric.iconName}
              delay={index}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
