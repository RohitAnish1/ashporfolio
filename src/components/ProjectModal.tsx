"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Activity, Info, Trophy, Settings, HelpCircle, TrendingUp, Sparkles } from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlayingSim, setIsPlayingSim] = useState(true);
  const [activeTab, setActiveTab] = useState<'details' | 'simulation'>('details');

  useEffect(() => {
    if (!project || activeTab !== 'simulation') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let offset = 0;

    const drawSimulation = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains('dark');
      
      // Theme colors
      const gridColor = isDark ? 'rgba(56, 189, 248, 0.08)' : 'rgba(2, 132, 199, 0.06)';
      const labelColor = isDark ? '#94a3b8' : '#64748b';
      const waveColorPrimary = isDark ? '#38bdf8' : '#0284c7';
      const waveColorSecondary = isDark ? '#2dd4bf' : '#0d9488';
      const accentColor = isDark ? '#fb7185' : '#e11d48';

      // Draw Grid
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      const step = 20;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw depending on project ID
      if (project.id === 'ich-detection') {
        // Draw Neural Network scanning CT Slice
        ctx.fillStyle = isDark ? '#0f172a' : '#f1f5f9';
        ctx.fillRect(40, 20, 200, 200);

        // draw concentric brain scan rings
        ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.2)' : 'rgba(100, 116, 139, 0.2)';
        ctx.beginPath();
        ctx.arc(140, 120, 80, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(140, 120, 60, 0, Math.PI * 2);
        ctx.stroke();

        // draw simulated bleeding region (glowing red polygon)
        ctx.fillStyle = 'rgba(225, 29, 72, 0.5)';
        ctx.beginPath();
        ctx.moveTo(110 + Math.sin(offset) * 3, 100);
        ctx.lineTo(150 + Math.cos(offset) * 2, 90);
        ctx.lineTo(160, 130 + Math.sin(offset) * 2);
        ctx.lineTo(120, 140);
        ctx.closePath();
        ctx.fill();

        // Draw bounding box label
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(100, 80, 70, 70);

        // Text labels
        ctx.fillStyle = accentColor;
        ctx.font = '10px monospace';
        ctx.fillText("ICH DETECTED: 89.2% dice", 100, 75);

        // Scan sweeping line
        const scanY = 20 + ((offset * 20) % 200);
        ctx.strokeStyle = waveColorSecondary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(40, scanY);
        ctx.lineTo(240, scanY);
        ctx.stroke();

        ctx.fillStyle = labelColor;
        ctx.fillText("Stage: U-Net Cascaded", 260, 50);
        ctx.fillText("Target: Voxel Volumetrics", 260, 70);
        ctx.fillText("Inference: 11.8ms", 260, 90);
      } 
      
      else if (project.id === 'eeg-platform') {
        // Draw Multi-Channel Scrolling Waves
        const channels = 4;
        const channelHeight = canvas.height / (channels + 1);

        for (let c = 0; c < channels; c++) {
          const yBase = (c + 1) * channelHeight;
          
          // Draw baseline
          ctx.strokeStyle = isDark ? 'rgba(51, 65, 85, 0.3)' : 'rgba(226, 232, 240, 0.5)';
          ctx.beginPath();
          ctx.moveTo(50, yBase);
          ctx.lineTo(canvas.width - 20, yBase);
          ctx.stroke();

          // Channel Name
          ctx.fillStyle = labelColor;
          ctx.font = '11px monospace';
          ctx.fillText(`CH${c + 1}-FP${c === 0 ? 'z' : c === 1 ? '3' : c === 2 ? '4' : 'o'}`, 10, yBase + 4);

          // Waveform
          ctx.strokeStyle = c % 2 === 0 ? waveColorPrimary : waveColorSecondary;
          ctx.lineWidth = 1.2;
          ctx.beginPath();

          for (let x = 50; x < canvas.width - 20; x++) {
            const rad = (x + offset * 2) * 0.05;
            let amp = Math.sin(rad) * 12 + Math.cos(rad * 2.3) * 6;

            // Introduce occasional spike anomalies on CH1
            if (c === 0 && Math.floor((x + offset) / 140) % 3 === 0) {
              amp += Math.sin((x + offset) * 0.5) * 25;
            }

            const y = yBase + amp;
            if (x === 50) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }

        // Seizure Alert Indicator if CH1 spikes
        if (Math.floor(offset / 70) % 3 === 0) {
          ctx.fillStyle = 'rgba(239, 68, 68, 0.15)';
          ctx.fillRect(150, 10, 80, canvas.height - 20);
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.8)';
          ctx.strokeRect(150, 10, 80, canvas.height - 20);

          ctx.fillStyle = '#ef4444';
          ctx.font = 'bold 9px sans-serif';
          ctx.fillText("SPIKE ARTIFACT", 155, 25);
        }
      } 
      
      else if (project.id === 'rehab-glove') {
        // Draw Mirror Flex Kinematics (glove)
        const baseOffset = offset * 0.03;
        const angle = (Math.sin(baseOffset) + 1) / 2; // 0 to 1 flexion range

        ctx.fillStyle = labelColor;
        ctx.font = '12px monospace';
        ctx.fillText(`Flexion Angle: ${(angle * 90).toFixed(1)}°`, 20, 30);
        ctx.fillText("ESP-NOW Sync: OK (< 28ms)", 20, 50);

        // draw Master arm (sensor inputs)
        ctx.strokeStyle = waveColorPrimary;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(60, 180);
        ctx.lineTo(120, 140);
        ctx.lineTo(160, 140 - angle * 50);
        ctx.stroke();

        ctx.fillStyle = waveColorPrimary;
        ctx.beginPath();
        ctx.arc(120, 140, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText("MASTER SENSOR", 60, 200);

        // draw Slave robotic arm (servo outputs)
        ctx.strokeStyle = waveColorSecondary;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(260, 180);
        ctx.lineTo(320, 140);
        ctx.lineTo(360, 140 - angle * 50);
        ctx.stroke();

        ctx.fillStyle = waveColorSecondary;
        ctx.beginPath();
        ctx.arc(320, 140, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText("SLAVE ACTUATOR", 260, 200);

        // draw link line showing transmission
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(160, 140 - angle * 50);
        ctx.lineTo(360, 140 - angle * 50);
        ctx.stroke();
        ctx.setLineDash([]);
      } 
      
      else {
        // Fallback generic physiological waveforms
        ctx.strokeStyle = waveColorPrimary;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x++) {
          const y = canvas.height / 2 + Math.sin((x + offset) * 0.02) * 40 + Math.cos((x + offset) * 0.05) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.fillStyle = labelColor;
        ctx.font = '12px monospace';
        ctx.fillText("Biosignal Stream: Active", 20, 30);
      }

      if (isPlayingSim) {
        offset += 1;
      }
      animId = requestAnimationFrame(drawSimulation);
    };

    drawSimulation();
    return () => cancelAnimationFrame(animId);
  }, [project, activeTab, isPlayingSim]);

  if (!project) return null;

  const { details } = project;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
        />

        {/* Modal Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-4xl bg-background border border-card-border rounded-3xl shadow-2xl overflow-hidden glass z-10 my-8 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-6 border-b border-card-border flex items-center justify-between bg-card-bg">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary-glow border border-primary/20 text-primary">
                <Activity className="h-5 w-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-semibold text-secondary tracking-widest">{project.category}</span>
                <h3 className="font-display font-bold text-xl md:text-2xl mt-0.5">{project.title}</h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl border border-card-border bg-background hover:bg-card-border hover:scale-105 active:scale-95 transition-all cursor-pointer"
              aria-label="Close Modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex px-6 border-b border-card-border bg-card-bg/40 gap-2">
            <button
              onClick={() => setActiveTab('details')}
              className={`px-4 py-3 text-xs md:text-sm font-semibold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'details'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-foreground/60 hover:text-foreground'
              }`}
            >
              <Info className="h-4 w-4" />
              Project Breakdown
            </button>
            <button
              onClick={() => setActiveTab('simulation')}
              className={`px-4 py-3 text-xs md:text-sm font-semibold border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'simulation'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-foreground/60 hover:text-foreground'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              Clinical Telemetry Simulation
            </button>
          </div>

          {/* Content Area */}
          <div className="p-6 overflow-y-auto flex-1 flex flex-col gap-8">
            {activeTab === 'details' ? (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Left Columns: Text Sections */}
                <div className="md:col-span-8 flex flex-col gap-6">
                  
                  {/* Problem & Clinical Need */}
                  <div className="p-5 rounded-2xl bg-card-bg/40 border border-card-border/50 flex flex-col gap-2">
                    <h4 className="font-display font-bold text-base flex items-center gap-2 text-primary">
                      <HelpCircle className="h-4 w-4" />
                      Problem & Clinical Need
                    </h4>
                    <p className="text-sm text-foreground/80 leading-relaxed font-semibold">
                      {details.clinicalNeed}
                    </p>
                    <p className="text-sm text-foreground/75 leading-relaxed mt-2">
                      {details.problemStatement}
                    </p>
                  </div>

                  {/* Solution & Implementation */}
                  <div className="flex flex-col gap-2">
                    <h4 className="font-display font-bold text-base flex items-center gap-2 text-secondary">
                      <Settings className="h-4 w-4" />
                      Solution & Architecture
                    </h4>
                    <p className="text-sm text-foreground/85 leading-relaxed">
                      {details.solutionDescription}
                    </p>
                  </div>

                  {/* Challenges Faced */}
                  <div className="flex flex-col gap-2">
                    <h4 className="font-display font-bold text-base flex items-center gap-2 text-yellow-500">
                      <Trophy className="h-4 w-4" />
                      Challenges & Engineering Solutions
                    </h4>
                    <p className="text-sm text-foreground/85 leading-relaxed">
                      {details.challengesFaced}
                    </p>
                  </div>

                  {/* Results & Future scope */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                      <h5 className="font-semibold text-sm text-green-500 flex items-center gap-1.5">
                        <TrendingUp className="h-4 w-4" />
                        Outcomes & Results
                      </h5>
                      <p className="text-xs text-foreground/80 mt-1 leading-relaxed">{details.results}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-primary-glow border border-primary/20">
                      <h5 className="font-semibold text-sm text-primary flex items-center gap-1.5">
                        <Activity className="h-4 w-4" />
                        Future Improvements
                      </h5>
                      <p className="text-xs text-foreground/80 mt-1 leading-relaxed">{details.futureImprovements}</p>
                    </div>
                  </div>

                </div>

                {/* Right Columns: Image Gallery, Specs, Links */}
                <div className="md:col-span-4 flex flex-col gap-6">
                  
                  {/* Media Snapshot */}
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-foreground/50">Thumbnail Preview</span>
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-card-border shadow-inner">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Tech stack badge list */}
                  <div className="flex flex-col gap-2">
                    <span className="text-xs font-semibold text-foreground/50">Technologies Used</span>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-card-border/60 text-foreground/80 text-xs border border-card-border/40 font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* External Actions */}
                  <div className="flex flex-col gap-3 mt-4">
                    <a
                      href={project.googleDriveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-md hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Access Google Drive Files
                    </a>
                    
                    <div className="p-3 text-center border border-card-border rounded-xl bg-card-bg/40">
                      <span className="text-xs text-foreground/50 block">Project Status</span>
                      <span className="text-sm font-bold text-secondary mt-0.5 block">{project.status}</span>
                    </div>
                  </div>

                </div>

              </div>
            ) : (
              // Biomedical Signal / Wave Simulation tab
              <div className="flex flex-col items-center gap-6 py-4">
                <div className="w-full max-w-2xl bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-inner">
                  {/* Scope header controls */}
                  <div className="bg-slate-900 px-4 py-2 flex items-center justify-between text-slate-400 font-mono text-[10px] border-b border-slate-800">
                    <span>BIOMEDICAL SCOPE TELEMETRY // v1.0.4</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setIsPlayingSim(!isPlayingSim)}
                        className="px-2 py-1 bg-slate-800 rounded border border-slate-700 hover:bg-slate-700 active:scale-95 transition-all text-white font-bold cursor-pointer"
                      >
                        {isPlayingSim ? "PAUSE FEED" : "RUN FEED"}
                      </button>
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
                      <span className="text-green-500 font-bold">ONLINE</span>
                    </div>
                  </div>

                  {/* Scope Canvas */}
                  <div className="p-2 bg-slate-950 flex items-center justify-center">
                    <canvas
                      ref={canvasRef}
                      width={520}
                      height={240}
                      className="w-full h-auto bg-slate-950 block"
                    />
                  </div>
                </div>

                <div className="max-w-xl text-center flex flex-col gap-2">
                  <h4 className="font-display font-semibold text-base">Interactive Waveform Scope</h4>
                  <p className="text-xs text-foreground/60 leading-relaxed">
                    This simulation replicates the real-time signal logic used in the project. For AI Healthcare pipelines, it displays segmentations and frame sweep speeds. For Neurotech and Devices, it showcases joint flexions, synchronization limits, and filtering spikes.
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
