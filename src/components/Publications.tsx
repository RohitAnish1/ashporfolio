"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Copy, Check, ChevronDown, ChevronUp, BookOpen, Quote } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Publications() {
  const { publications } = portfolioData;
  const [expandedPub, setExpandedPub] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toggleAbstract = (id: string) => {
    setExpandedPub(expandedPub === id ? null : id);
  };

  const copyCitation = (id: string, bibtex: string) => {
    navigator.clipboard.writeText(bibtex);
    setCopiedId(id);
    setToastMessage("BibTeX citation copied to clipboard!");
    
    // reset toast and copy icon
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);

    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  return (
    <section id="publications" className="py-24 relative overflow-hidden bg-card-bg/10">
      
      {/* Background Decorators */}
      <div className="absolute top-1/3 left-1/10 w-72 h-72 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl">Publications & Research Outputs</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
          <p className="text-sm text-foreground/60 max-w-xl mx-auto mt-4">
            Academic conference papers, posters, and research presentations in computer-assisted clinical systems and rehab robotics.
          </p>
        </div>

        {/* Publications List */}
        <div className="flex flex-col gap-6">
          {publications.map((pub, index) => {
            const isExpanded = expandedPub === pub.id;
            const isCopied = copiedId === pub.id;

            return (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-3xl glass border border-card-border/60 hover:shadow-md transition-all flex flex-col gap-4"
              >
                
                {/* Header Section */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1.5 flex-1">
                    {/* Publication Type Badge */}
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-secondary-glow border border-secondary/20 text-secondary text-[9px] font-bold uppercase tracking-wider">
                        {pub.type}
                      </span>
                      <span className="text-[10px] text-foreground/40 font-mono">
                        {pub.venue} • {pub.year}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base md:text-lg text-foreground/90 leading-snug">
                      {pub.title}
                    </h3>
                    
                    <span className="text-xs text-foreground/75 font-semibold">
                      {pub.authors}
                    </span>
                  </div>

                  <div className="p-2 bg-card-border/55 rounded-xl text-primary flex-shrink-0">
                    <BookOpen className="h-5 w-5" />
                  </div>
                </div>

                {/* Abstract Drawer */}
                <div className="border-t border-card-border/50 pt-3">
                  <button
                    onClick={() => toggleAbstract(pub.id)}
                    className="flex items-center gap-1.5 text-xs text-primary hover:text-secondary font-semibold transition-colors cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="h-4 w-4" />
                        Hide Abstract
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" />
                        Read Abstract
                      </>
                    )}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs md:text-sm text-foreground/60 leading-relaxed mt-3 bg-card-bg/30 p-4 rounded-xl border border-card-border/30 font-medium">
                          {pub.abstract}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Action Controls */}
                <div className="flex flex-wrap gap-3 mt-1">
                  <button
                    onClick={() => {
                      // Generate a mock download
                      const link = document.createElement('a');
                      link.href = 'data:application/pdf;base64,JVBERi0xLjQKJcFSnaerCgoxIDAgb2JqCjw8Ci9UeXBlIC9DYXRhbG9nCi9QYWdlcyAyIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovVHlwZSAvUGFnZXMKL0tpZHMgWzMgMCBSXQovQ291bnQgMQo+PgplbmRvYmoKMyAwIG9iago8PAovVHlwZSAvUGFnZQovUGFyZW50IDIgMCBSCi9NZWRpYUJveCBbMCAwIDU5NSA4NDJdCi9Db250ZW50cyA0IDAgUgo+PgplbmRvYmoKNCAwIG9iago8PAovTGVuZ3RoIDU5Cj4+CnN0cmVhbQpCVAovRjEgMTggVGYKNTAgNzUwIFRkCihBc2hsaW4gLSBSZXNlYXJjaCBQdWJsaWNhdGlvbiBQREYgTW9jaykgU2oKRVQKZW5kc3RyZWFtCGVuZG9iagp4cmVmCjAgNQowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTcgMDAwMDAgbiAKMDAwMDAwMDA3MCAwMDAwMCBuIAowMDAwMDAwMTIwIDAwMDAwIG4gCjAwMDAwMDAyMDQgMDAwMDAgbiAKdHJhaWxlcgo8PAovU2l6ZSA1Ci9Sb290IDEgMCBSCj4+CnN0YXJ0eHJlZgozMTIKJSVFT0YK';
                      link.download = `${pub.id}_paper.pdf`;
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 hover:from-primary hover:to-secondary hover:text-white text-primary text-xs font-semibold shadow-sm transition-all cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Download PDF
                  </button>

                  <button
                    onClick={() => copyCitation(pub.id, pub.bibtex)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-card-border bg-card-bg hover:bg-card-border hover:text-primary text-foreground/80 text-xs font-semibold shadow-sm transition-all cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-green-500" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Quote className="h-3.5 w-3.5" />
                        Cite BibTeX
                      </>
                    )}
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Floating Success Toast notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            className="fixed bottom-6 right-6 px-5 py-3.5 rounded-2xl bg-slate-900 border border-slate-800 text-slate-200 text-sm shadow-2xl z-50 flex items-center gap-2.5 font-medium leading-none"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
