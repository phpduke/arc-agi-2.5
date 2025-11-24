import React from 'react';
import { ArrowRight, BrainCircuit, Code, Play } from 'lucide-react';
import { ArcGridProps } from '../types';
import { DEMO_INPUT_GRID, DEMO_OUTPUT_GRID } from '../constants';
import { Button } from './Button';

const Grid: React.FC<ArcGridProps> = ({ grid, label }) => {
  return (
    <div className="flex flex-col items-center gap-4 group">
      <div className="flex items-center gap-2 text-sm font-mono text-gray-500 uppercase tracking-widest group-hover:text-neon-blue transition-colors">
        {label}
      </div>
      <div 
        className="grid gap-1 p-2 bg-black border border-zinc-800 shadow-[0_0_20px_rgba(0,0,0,0.5)] relative"
        style={{ 
          gridTemplateColumns: `repeat(${grid[0].length}, minmax(0, 1fr))` 
        }}
      >
        {/* Corner markers */}
        <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-zinc-600"></div>
        <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-zinc-600"></div>
        <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-zinc-600"></div>
        <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-zinc-600"></div>
        
        {grid.map((row, rowIndex) => (
          row.map((cell, colIndex) => {
             // Map cell numbers to specific neon colors dynamically
             const colors = [
                 'bg-zinc-900/50 border border-zinc-900/50', // 0
                 'bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.5)] border border-blue-400', // 1
                 'bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.5)] border border-red-400', // 2
                 'bg-green-600 shadow-[0_0_10px_rgba(22,163,74,0.5)] border border-green-400', // 3
             ];
             const cellClass = colors[cell] || 'bg-gray-800';

             return (
                <div 
                  key={`${rowIndex}-${colIndex}`}
                  className={`w-8 h-8 sm:w-10 sm:h-10 ${cellClass} transition-all duration-300`}
                />
             );
          })
        ))}
      </div>
    </div>
  );
};

export const ProblemDemo: React.FC = () => {
  return (
    <section className="py-32 bg-black relative overflow-hidden border-t border-zinc-900">
      
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <BrainCircuit className="w-12 h-12 text-neon-purple mx-auto mb-4 animate-pulse-slow" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Cognitive <span className="text-neon-purple">Calibration</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto font-mono">
            Tasks trivial for biology, impossible for transformers.
          </p>
        </div>

        {/* Explanation Box */}
        <div className="max-w-3xl mx-auto mb-12 text-center">
             <h3 className="text-neon-blue font-mono uppercase tracking-wider text-sm mb-2">Task Logic: Universal Gravity</h3>
             <p className="text-gray-400">
                Objects suspended in space must fall to the lowest available position in their column, stacking on top of each other. Order is preserved.
             </p>
        </div>

        {/* Unified Demo & CTA Container */}
        <div className="max-w-5xl mx-auto">
            
            <div className="relative group">
                {/* Glow Effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-purple rounded-xl opacity-20 group-hover:opacity-50 blur-xl transition duration-1000 -z-10"></div>

                {/* Top Part: Visualizer */}
                <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-20 bg-zinc-900/90 p-8 md:p-12 border border-zinc-800 rounded-t-xl backdrop-blur-sm relative z-10">
                    {/* Decorative connection lines */}
                    <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent -z-10 hidden lg:block"></div>

                    <Grid grid={DEMO_INPUT_GRID} label="Input" />
                    
                    <div className="flex flex-col items-center gap-2 text-gray-600 z-10 bg-black px-4">
                        <div className="p-3 rounded-full border border-zinc-700 bg-zinc-900 text-neon-purple shadow-[0_0_15px_rgba(188,19,254,0.3)]">
                            <ArrowRight className="w-6 h-6" />
                        </div>
                        <span className="font-mono text-[10px] tracking-widest text-neon-purple animate-pulse mt-2">SOLVE</span>
                    </div>

                    <Grid grid={DEMO_OUTPUT_GRID} label="Output" />
                </div>

                {/* Bottom Part: Integrated CTA */}
                <div className="bg-zinc-900/90 border-x border-b border-zinc-800 p-8 rounded-b-xl relative overflow-hidden z-10 backdrop-blur-sm">
                    {/* Scanline background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_2px,#000_2px)] bg-[size:100%_4px] opacity-20 pointer-events-none"></div>
                    
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                        <div className="text-left">
                            <h3 className="text-2xl font-bold text-white mb-2">Looks Simple?</h3>
                            <p className="text-gray-400 mb-4 max-w-xl">
                                It's easy to solve visually. Now try expressing this logic in Python using the fewest characters possible.
                            </p>
                            <div className="flex items-center gap-2 text-sm font-mono text-neon-green">
                                <Code size={16} />
                                <span>Current Record: 42 bytes</span>
                            </div>
                        </div>
                        
                        <div className="shrink-0">
                            <Button variant="outline" className="border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black">
                                <Play size={16} />
                                Golf this Solution
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-center mt-4 opacity-50">
                <p className="text-zinc-600 text-xs font-mono">
                    Redirecting to EDITOR_V2...
                </p>
            </div>
        </div>
      </div>
    </section>
  );
};