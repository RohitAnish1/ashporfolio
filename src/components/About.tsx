"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, GraduationCap, Brain, Activity, Heart, ShieldAlert } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { bio, socials, profileImage } = portfolioData;

  const socialLinks = [
    { icon: <Mail className="h-5 w-5" />, href: `mailto:${socials.email}`, label: 'Email' },
    { icon: <Linkedin className="h-5 w-5" />, href: socials.linkedin, label: 'LinkedIn' },
    { icon: <Github className="h-5 w-5" />, href: socials.github, label: 'GitHub' },
    { icon: <GraduationCap className="h-5 w-5" />, href: socials.scholar, label: 'Google Scholar' },
  ];

  const focusAreas = [
    {
      icon: <Brain className="h-6 w-6 text-primary" />,
      title: "Neurological Focus",
      description: "Developing solutions to address neurodegenerative disorders, stroke rehabilitation, and brain-computer interfacing."
    },
    {
      icon: <Activity className="h-6 w-6 text-secondary" />,
      title: "Rehabilitation Systems",
      description: "Designing dynamic robotic orthoses and digital tracking setups to speed up patient motor recovery."
    },
    {
      icon: <Heart className="h-6 w-6 text-red-500" />,
      title: "Clinical Impact First",
      description: "Working side-by-side with clinical engineers and neurologists to design validated, patient-safe hardware."
    }
  ];

  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = 'data:application/pdf;base64,JVBERi0xLjQKJcFSnaerCgoxIDAgb2JqCjw8Ci9UeXBlIC9DYXRhbG9nCi9QYWdlcyAyIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovVHlwZSAvUGFnZXMKL0tpZHMgWzMgMCBSXQovQ291bnQgMQo+PgplbmRvYmoKMyAwIG9iago8PAovVHlwZSAvUGFnZQovUGFyZW50IDIgMCBSCi9NZWRpYUJveCBbMCAwIDU5NSA4NDJdCi9Db250ZW50cyA0IDAgUgo+PgplbmRvYmoKNCAwIG9iago8PAovTGVuZ3RoIDU5Cj4+CnN0cmVhbQpCVAovRjEgMTggVGYKNTAgNzUwIFRkCihBc2hsaW4gLSBCaW9tZWRpY2FsIEVuZ2luZWVyICYgSGVhbHRoY2FyZSBJbm5vdmF0b3IgUmVzdW1lKSBTagpFVAplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA1CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDAxNyAwMDAwMCBuIAowMDAwMDAwMDcwIDAwMDAwIG4gCjAwMDAwMDAxIgowMDAwMCBuIAowMDAwMDAwMjA0IDAwMDAwIG4gCnRyYWlsZXIKPDwKL1NpemUgNQovUm9vdCAxIDAgUgo+PgpzdGFydHhyZWYKMzEyCiUlRU9GCg==';
    link.download = 'Ashlin_Biomedical_Engineer_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl">About Me</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Photo & Socials */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass p-2 group"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profileImage}
                  alt="Ashlin Profile Photo"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              </div>
            </motion.div>

            {/* Social Links Row */}
            <div className="flex gap-4 mt-8">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-card-border bg-card-bg text-foreground/70 hover:text-primary hover:border-primary/40 hover:scale-110 active:scale-95 transition-all shadow-md cursor-pointer"
                  title={social.label}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <button
              onClick={handleResumeDownload}
              className="mt-8 px-6 py-3 rounded-xl bg-card-bg border border-card-border hover:bg-card-border font-medium shadow-md transition-all cursor-pointer"
            >
              Download PDF Resume
            </button>
          </div>

          {/* Right Side: Biography & Focus areas */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-4 text-foreground/80 leading-relaxed text-sm md:text-base"
            >
              {bio.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>

            {/* Specialization Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4">
              {focusAreas.map((area, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-5 rounded-2xl glass hover:shadow-lg hover:border-primary/30 transition-all flex flex-col gap-3"
                >
                  <div className="p-2 w-fit rounded-xl bg-card-border/50">
                    {area.icon}
                  </div>
                  <h3 className="font-display font-semibold text-base">{area.title}</h3>
                  <p className="text-xs text-foreground/60 leading-relaxed">{area.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
