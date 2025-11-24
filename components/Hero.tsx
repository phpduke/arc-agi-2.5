import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { Terminal, ChevronRight, Hash } from 'lucide-react';

export const Hero: React.FC = () => {
  const [activeStatIndex, setActiveStatIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStatIndex((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: "Launch Date", value: "Dec 03", color: "text-neon-blue" },
    { label: "Prize Pool", value: "$50,000", color: "text-neon-green" },
    { label: "LLM Success", value: "3.5%", color: "text-neon-pink" },
    { label: "Target Size", value: "<500B", color: "text-neon-purple" },
  ];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-arc-bg text-white overflow-hidden pt-20 pb-10">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[size:40px_40px] bg-grid-pattern opacity-10 transform perspective-1000 rotate-x-12 scale-150 origin-bottom"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-arc-bg via-transparent to-transparent"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,243,255,0.05)_0%,transparent_70%)]"></div>
      
      {/* Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-blue/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-neon-purple/10 rounded-full blur-[100px] animate-pulse-slow delay-1000"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full flex flex-col items-center mt-10">
        
        {/* Top Badge */}
        <div className="mb-8 flex items-center gap-3 px-4 py-2 rounded-none border border-zinc-800 bg-black/80 backdrop-blur-sm shadow-[0_0_15px_rgba(0,0,0,0.5)]">
          <div className="w-1.5 h-1.5 bg-neon-green animate-ping"></div>
          <span className="font-mono text-[10px] md:text-xs text-neon-green tracking-[0.2em] uppercase">System Status: Unofficial Competition</span>
        </div>

        {/* Main Title */}
        <div className="relative mb-4 group">
          <h1 
            className="text-6xl md:text-9xl font-black tracking-tighter text-center glitch-text select-none text-white mix-blend-screen"
            data-text="ARC AGI 2.5"
          >
            ARC AGI 2.5
          </h1>
          <div className="absolute -inset-4 bg-neon-blue/20 blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-500"></div>
        </div>

        {/* Subtitle */}
        <div className="flex items-center gap-4 mb-12">
            <div className="h-px w-8 md:w-24 bg-gradient-to-r from-transparent to-neon-purple"></div>
            <div className="font-mono text-lg md:text-2xl text-neon-purple tracking-tight flex items-center gap-2 text-shadow shadow-neon-purple">
                <Terminal size={20} />
                <span>CODE_GOLF_VERSION</span>
            </div>
            <div className="h-px w-8 md:w-24 bg-gradient-to-l from-transparent to-neon-purple"></div>
        </div>

        <p className="max-w-2xl text-center text-gray-400 text-lg md:text-xl leading-relaxed mb-12 border-l-2 border-neon-blue/50 pl-6 bg-gradient-to-r from-neon-blue/5 to-transparent py-2">
          "Your quest to solve puzzles where <span className="text-white font-semibold border-b border-neon-pink">LLMs suck</span> but even a kid performs great is here."
        </p>

        {/* CTA Group */}
        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-md relative z-20 mb-20">
          <Button fullWidth variant="primary">
            <ChevronRight size={18} />
            Register Now
          </Button>
          <Button variant="outline" fullWidth>
            <Hash size={18} />
            View Leaderboard
          </Button>
        </div>

        {/* Stats Preview - Auto Animated */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800 w-full max-w-5xl">
            {stats.map((stat, index) => {
                const isActive = activeStatIndex === index;
                return (
                    <div 
                        key={index} 
                        className={`
                            relative p-6 text-center transition-all duration-500 
                            ${isActive ? 'bg-zinc-900 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]' : 'bg-black/90'}
                        `}
                    >
                        {/* Active Border Line */}
                        <div className={`absolute top-0 left-0 w-full h-0.5 transition-colors duration-500 ${isActive ? stat.color.replace('text-', 'bg-') : 'bg-transparent'}`}></div>
                        
                        <div className={`text-2xl font-mono font-bold mb-2 transition-colors duration-300 ${isActive ? stat.color : 'text-white'}`}>
                            {stat.value}
                        </div>
                        <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                            {stat.label}
                        </div>
                    </div>
                );
            })}
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce pointer-events-none">
        <span className="text-[10px] font-mono uppercase tracking-widest">Scroll to Decrypt</span>
        <div className="w-px h-8 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </div>
  );
};
