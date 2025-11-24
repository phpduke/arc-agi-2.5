import React from 'react';
import { AlertTriangle, Activity, Eye, Lock, Database } from 'lucide-react';

export const StatsSection: React.FC = () => {
  return (
    <section className="py-32 bg-black relative border-t border-zinc-900">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-zinc-900/20 to-transparent"></div>
      <div className="absolute top-20 left-10 opacity-20">
         <Database size={200} className="text-neon-blue animate-pulse-slow" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 text-neon-pink border border-neon-pink/30 bg-neon-pink/5 px-3 py-1 text-xs font-mono mb-8 uppercase tracking-wider shadow-[0_0_10px_rgba(255,0,85,0.2)]">
              <AlertTriangle size={12} />
              <span>Critical Failure Detected</span>
            </div>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8 text-white">
              LLMs have hit a <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-red-600">Reasoning Wall</span>
            </h2>

            <p className="text-xl text-gray-400 leading-relaxed mb-8 font-light">
              While they can write poetry, SOTA models struggle to solve basic visual logic that a child masters instantly. The acceptance rates are abysmal.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 border-l-2 border-zinc-800 hover:border-neon-blue transition-colors bg-white/5">
                <div className="text-neon-blue mt-1"><Activity size={20} /></div>
                <div>
                   <h4 className="text-white font-bold font-mono text-sm uppercase mb-1">Human Benchmark</h4>
                   <p className="text-gray-400 text-sm">Humans intuitively solve these patterns with ~85-95% accuracy.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 p-4 border-l-2 border-zinc-800 hover:border-neon-pink transition-colors bg-white/5">
                <div className="text-neon-pink mt-1"><Lock size={20} /></div>
                <div>
                   <h4 className="text-white font-bold font-mono text-sm uppercase mb-1">LLM Limitation</h4>
                   <p className="text-gray-400 text-sm">Current transformers fail to generalize outside training distribution.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Container - "Classified Intel" Style */}
          <div className="lg:w-1/2 w-full relative group order-1 lg:order-2">
            
            {/* Holographic border effect */}
            <div className="absolute -inset-[2px] bg-gradient-to-r from-neon-blue via-transparent to-neon-purple rounded-sm opacity-50 group-hover:opacity-100 blur-sm transition duration-500"></div>
            
            <div className="relative bg-black border border-zinc-700 p-1 overflow-hidden clip-path-slant">
                {/* Overlay UI elements */}
                <div className="absolute top-4 left-4 flex gap-2 z-20 bg-black/80 px-2 py-1 border border-zinc-800">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse mt-1"></div>
                    <span className="text-[10px] font-mono text-gray-400 tracking-widest">CONFIDENTIAL // DO NOT DISTRIBUTE</span>
                </div>
                
                <div className="absolute bottom-4 right-4 text-[10px] font-mono text-neon-blue z-20 bg-black/80 px-2 py-1 border border-zinc-800">
                    SRC: THE_DECODER // ARC_AGI_2.5
                </div>
                
                {/* The Requested Image */}
                <div className="relative overflow-hidden">
                    <img 
                        src="https://the-decoder.com/wp-content/uploads/2025/08/arc_agi_2_gpt5.png" 
                        alt="Graph showing low acceptance rates for LLMs on ARC AGI 2.5" 
                        className="w-full h-auto object-cover grayscale-[50%] hover:grayscale-0 transition-all duration-700 scale-100 hover:scale-105"
                    />
                    
                    {/* Grid overlay on image */}
                    <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,rgba(0,0,0,0.8)_2px)] bg-[size:100%_4px] pointer-events-none opacity-30"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none"></div>
                </div>
            </div>
            
            {/* Floating labels */}
            <div className="absolute -bottom-6 -left-6 text-zinc-700 font-mono text-[100px] font-bold leading-none opacity-20 select-none pointer-events-none -z-10">
                FAIL
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};