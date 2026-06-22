"use client";

import React from 'react';
import { Heart, Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-card-bg/20 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Brand logo */}
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary animate-pulse-slow" />
          <span className="font-display font-semibold text-sm tracking-tight text-foreground/80">
            Ashlin<span className="text-secondary">.BME</span>
          </span>
        </div>

        {/* Clinical Note */}
        <div className="flex items-center gap-1.5 text-xs text-foreground/50 font-medium">
          <span>Engineered with</span>
          <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500 animate-pulse" />
          <span>for clinical progress.</span>
        </div>

        {/* Copyright */}
        <div className="text-xs text-foreground/45">
          &copy; {new Date().getFullYear()} Ashlin. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
