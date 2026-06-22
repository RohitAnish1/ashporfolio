"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileText, ChevronDown } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        stiffness: 80,
        damping: 15,
      },
    },
  };

  const handleResumeDownload = () => {
    // Generate a mock PDF download
    const link = document.createElement('a');
    link.href = 'data:application/pdf;base64,JVBERi0xLjQKJcFSnaerCgoxIDAgb2JqCjw8Ci9UeXBlIC9DYXRhbG9nCi9QYWdlcyAyIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovVHlwZSAvUGFnZXMKL0tpZHMgWzMgMCBSXQovQ291bnQgMQo+PgplbmRvYmoKMyAwIG9iago8PAovVHlwZSAvUGFnZQovUGFyZW50IDIgMCBSCi9NZWRpYUJveCBbMCAwIDU5NSA4NDJdCi9Db250ZW50cyA0IDAgUgo+PgplbmRvYmoKNCAwIG9iago8PAovTGVuZ3RoIDU5Cj4+CnN0cmVhbQpCVAovRjEgMTggVGYKNTAgNzUwIFRkCihBc2hsaW4gLSBCaW9tZWRpY2FsIEVuZ2luZWVyICYgSGVhbHRoY2FyZSBJbm5vdmF0b3IgUmVzdW1lKSBTagpFVAplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAxNyAwMDAwMCBuIAowMDAwMDAwMDcwIDAwMDAwIG4gCjAwMDAwMDAxMjAgMDAwMDAgbiAKMDAwMDAwMDIwNCAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9TaXplIDUKL1Jvb3QgMSAwIFIKPj4Kc3RhcnR4cmVmCjMxMwolJUVPRgo=';
    link.download = 'Ashlin_Biomedical_Engineer_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 tech-grid">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-secondary/10 blur-3xl pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 tech-grid-dots opacity-60 pointer-events-none" />

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 text-center z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary-glow text-primary text-xs font-semibold uppercase tracking-wider"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            Active Clinical Solutions
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight max-w-4xl"
          >
            Building Healthcare Technologies That Create Real{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-500 to-secondary font-extrabold">
              Clinical Impact
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-foreground/80 font-medium tracking-wide max-w-2xl mt-2"
          >
            Biomedical Engineer <span className="text-secondary">|</span> Healthcare Innovator <span className="text-secondary">|</span> AI Researcher
          </motion.p>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base text-foreground/60 max-w-xl"
          >
            Developing deep learning diagnostics, interactive neuro-rehab hardware, and clean healthcare platforms to assist clinicians and improve patient outcomes.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mt-8 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              View Projects
              <ArrowDown className="h-4 w-4" />
            </a>

            <button
              onClick={handleResumeDownload}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-card-border bg-card-bg hover:bg-card-border hover:scale-[1.02] active:scale-[0.98] transition-all font-semibold cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              Download Resume
            </button>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl border border-primary/20 bg-primary-glow text-primary hover:bg-primary-glow/70 font-semibold cursor-pointer"
            >
              Contact
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Scroll Down Arrow */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-foreground/40 hidden md:block"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}
