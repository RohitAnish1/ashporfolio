"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, Activity, Info, Trophy, FolderHeart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const categories = ['All', 'AI Healthcare', 'Research', 'Neurotechnology', 'Medical Device', 'Digital Health'];

  const filteredProjects = portfolioData.projects.filter((project) => {
    const matchesCategory = filter === 'All' || project.category === filter;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.technologies.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-card-bg/20">
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-secondary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl md:text-4xl">Featured Projects</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
          <p className="text-sm text-foreground/60 max-w-xl mx-auto mt-4">
            Showcasing clinically validated devices, deep learning diagnostic applications, and medical software.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
          
          {/* Categories Scroll Area */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-gradient-to-r from-primary to-secondary text-white border-transparent shadow-md'
                    : 'bg-card-bg border-card-border hover:bg-card-border hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/40" />
            <input
              type="text"
              placeholder="Search title, technology..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-card-border bg-card-bg/60 focus:outline-none focus:border-primary/60 transition-colors"
            />
          </div>

        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isFlagship = project.isFlagship;
              
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -6 }}
                  className={`relative flex flex-col justify-between rounded-3xl overflow-hidden glass transition-all duration-300 ${
                    isFlagship
                      ? 'md:col-span-2 lg:col-span-2 border-primary/50 shadow-lg shadow-primary/10 ring-1 ring-primary/25 bg-gradient-to-br from-card-bg via-card-bg to-primary-glow/10'
                      : 'hover:border-primary/20 hover:shadow-md'
                  }`}
                >
                  
                  {/* Flagship Glow Decorator */}
                  {isFlagship && (
                    <div className="absolute inset-0 border border-primary/40 rounded-3xl pointer-events-none animate-pulse-slow" />
                  )}

                  <div>
                    {/* Project Header Image */}
                    <div className="relative aspect-video w-full bg-slate-950 overflow-hidden shadow-inner">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="px-2.5 py-1 rounded-lg bg-slate-950/80 text-white text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm border border-white/10">
                          {project.category}
                        </span>
                        
                        {isFlagship && (
                          <span className="px-2.5 py-1 rounded-lg bg-primary text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                            <FolderHeart className="h-3 w-3 animate-pulse" />
                            Flagship Project
                          </span>
                        )}
                      </div>

                      {/* Status Badge */}
                      <span className={`absolute top-4 right-4 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase border backdrop-blur-sm ${
                        project.status === 'Completed'
                          ? 'bg-green-500/20 text-green-400 border-green-500/20'
                          : 'bg-yellow-500/20 text-yellow-400 border-yellow-500/20 animate-pulse'
                      }`}>
                        {project.status}
                      </span>
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="font-display font-bold text-xl md:text-2xl mb-3 flex items-center gap-2">
                        {project.title}
                      </h3>
                      
                      <p className="text-sm text-foreground/70 mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-card-border/50 text-foreground/80 text-[10px] font-semibold border border-card-border/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Row */}
                  <div className="p-6 pt-0 flex gap-3 mt-4 border-t border-card-border/20 pt-4">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-card-border bg-card-bg hover:bg-card-border font-semibold text-xs md:text-sm hover:text-primary transition-colors cursor-pointer"
                    >
                      <Info className="h-4 w-4" />
                      View Details
                    </button>
                    
                    <a
                      href={project.googleDriveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 text-primary font-semibold text-xs md:text-sm hover:from-primary hover:to-secondary hover:text-white transition-all cursor-pointer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Google Drive
                    </a>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Details Modal overlay */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
      
    </section>
  );
}
