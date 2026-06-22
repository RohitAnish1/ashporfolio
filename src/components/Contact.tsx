"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Github, GraduationCap, Send, CheckCircle2, Loader2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const { socials } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('loading');

    // Simulate API request
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  const socialLinks = [
    { icon: <Mail className="h-5 w-5" />, href: `mailto:${socials.email}`, title: 'Email', value: socials.email },
    { icon: <Linkedin className="h-5 w-5" />, href: socials.linkedin, title: 'LinkedIn', value: 'ashlin-bme-portfolio' },
    { icon: <Github className="h-5 w-5" />, href: socials.github, title: 'GitHub', value: 'ashlin-bme' },
    { icon: <GraduationCap className="h-5 w-5" />, href: socials.scholar, title: 'Google Scholar', value: 'Ashlin Citation Index' },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      
      {/* Background Decorators */}
      <div className="absolute bottom-0 left-1/10 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl">Get In Touch</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
          <p className="text-sm text-foreground/60 max-w-xl mx-auto mt-4">
            Have questions about a research project, collaboration proposal, or clinical internship opportunity? Feel free to write a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Info & Links */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="p-6 rounded-3xl glass border border-card-border/60 flex flex-col gap-6">
              <h3 className="font-display font-bold text-lg md:text-xl border-b border-card-border pb-3">
                Contact Details
              </h3>
              
              <div className="flex flex-col gap-5">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group p-2.5 rounded-xl hover:bg-card-border/40 transition-colors cursor-pointer"
                  >
                    <div className="p-2.5 rounded-xl bg-primary-glow border border-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      {social.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs text-foreground/50 font-bold uppercase tracking-wider">
                        {social.title}
                      </span>
                      <span className="text-sm font-semibold text-foreground/80 mt-0.5 break-all">
                        {social.value}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl glass border border-card-border/60 shadow-md">
              
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12 gap-4"
                  >
                    <CheckCircle2 className="h-12 w-12 text-green-500 animate-bounce" />
                    <h3 className="font-display font-bold text-xl md:text-2xl text-green-500">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-sm text-foreground/60 max-w-sm leading-relaxed">
                      Thank you! Your message has been compiled and transmitted. Ashlin will review it and get back to you shortly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-6 px-6 py-2.5 rounded-xl border border-card-border bg-card-bg hover:bg-card-border font-semibold text-sm transition-all cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-xs font-bold text-foreground/60 uppercase tracking-wider">
                          Your Name
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="px-4 py-3 rounded-xl border border-card-border bg-background focus:outline-none focus:border-primary/50 text-sm transition-colors"
                          placeholder="Dr. John Doe"
                        />
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-xs font-bold text-foreground/60 uppercase tracking-wider">
                          Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="px-4 py-3 rounded-xl border border-card-border bg-background focus:outline-none focus:border-primary/50 text-sm transition-colors"
                          placeholder="john.doe@hospital.org"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-xs font-bold text-foreground/60 uppercase tracking-wider">
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="px-4 py-3 rounded-xl border border-card-border bg-background focus:outline-none focus:border-primary/50 text-sm transition-colors resize-none"
                        placeholder="Describe your project proposal, hiring opportunity, or questions..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:scale-100 transition-all cursor-pointer text-sm"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Processing Message...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          Send Encrypted Message
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
