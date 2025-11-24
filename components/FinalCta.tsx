import React from 'react';
import { Button } from './Button';
import { Calendar, Zap, RefreshCw, ArrowRight } from 'lucide-react';

export const FinalCta: React.FC = () => {
  return (
    <section className="py-32 px-4 relative overflow-hidden bg-black">
        {/* Mesh Gradient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(188,19,254,0.15),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,243,255,0.1),transparent_50%)]"></div>
        
        <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">
            
            <div className="mb-8 p-4 border border-neon-blue/30 rounded-full bg-neon-blue/5 animate-float">
                <Zap className="w-8 h-8 text-neon-blue fill-neon-blue" />
            </div>

            <h2 className="text-5xl md:text-7xl font-black mb-8 text-white tracking-tight uppercase">
                Monthly <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">Contest Schedule</span>
            </h2>

            {/* Schedule Timeline */}
            <div className="w-full max-w-4xl mb-16 bg-zinc-900/30 border border-zinc-800 p-8 rounded-xl backdrop-blur-sm">
                <div className="flex items-center justify-center gap-2 mb-8 text-gray-400 font-mono text-sm uppercase tracking-widest">
                    <RefreshCw size={14} className="animate-spin-slow" />
                    <span>Synchronized Global Start Times</span>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative">
                    {/* Connecting Line */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-zinc-800 -z-10"></div>

                    <div className="flex flex-col items-center bg-black px-6 py-4 border border-neon-green shadow-[0_0_15px_rgba(10,255,10,0.2)] transform scale-110 z-10">
                        <span className="text-xs text-neon-green font-mono mb-1">UPCOMING</span>
                        <span className="text-2xl font-bold text-white">Dec 03</span>
                        <span className="text-xs text-gray-500">Round #1</span>
                    </div>

                    <ArrowRight className="md:hidden text-zinc-600 rotate-90 my-2" />

                    <div className="flex flex-col items-center bg-black px-6 py-4 border border-zinc-800 z-10 opacity-70">
                        <span className="text-xs text-gray-500 font-mono mb-1">NEXT</span>
                        <span className="text-xl font-bold text-gray-300">Jan 03</span>
                        <span className="text-xs text-gray-600">Round #2</span>
                    </div>

                    <ArrowRight className="md:hidden text-zinc-600 rotate-90 my-2" />

                    <div className="flex flex-col items-center bg-black px-6 py-4 border border-zinc-800 z-10 opacity-50">
                        <span className="text-xs text-gray-500 font-mono mb-1">FUTURE</span>
                        <span className="text-xl font-bold text-gray-400">Feb 03</span>
                        <span className="text-xs text-gray-600">Round #3</span>
                    </div>
                </div>
            </div>

            <div className="w-full max-w-md mx-auto transform hover:scale-105 transition-transform duration-300">
                <Button fullWidth variant="primary" className="text-lg py-6 shadow-[0_0_50px_rgba(0,243,255,0.3)]">
                    Register for Contest
                </Button>
            </div>
            
            <p className="mt-8 text-sm font-mono text-gray-500 flex items-center gap-2 justify-center">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Registrations closing in: 14:23:59
            </p>
        </div>
    </section>
  );
};
