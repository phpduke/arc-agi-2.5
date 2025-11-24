import React from 'react';
import { ShieldCheck, Trophy, Code2, Medal } from 'lucide-react';
import { FeatureCardProps } from '../types';

const FeatureCard: React.FC<FeatureCardProps & { index: number }> = ({ icon: Icon, title, description, index }) => (
  <div className="group relative h-full flex flex-col">
    {/* Background & Border Container (Absolute) */}
    <div className="absolute inset-0 bg-zinc-800/50 clip-path-slant group-hover:bg-neon-blue/20 transition-colors duration-500 pointer-events-none"></div>
    <div className="absolute inset-[1px] bg-black clip-path-slant pointer-events-none"></div>

    {/* Content Container (Relative for correct height sizing) */}
    <div className="relative z-10 p-8 flex flex-col h-full clip-path-slant">
        
        {/* Decorative Corners */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-zinc-700 group-hover:border-neon-blue transition-colors"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-zinc-700 group-hover:border-neon-blue transition-colors"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-zinc-700 group-hover:border-neon-blue transition-colors"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-zinc-700 group-hover:border-neon-blue transition-colors"></div>

        {/* Header: Icon & Number */}
        <div className="flex justify-between items-start mb-6">
            <div className="w-14 h-14 flex items-center justify-center bg-zinc-900 border border-zinc-800 group-hover:border-neon-blue/50 group-hover:shadow-[0_0_20px_rgba(0,243,255,0.2)] transition-all duration-300 rounded-sm">
                <Icon size={28} className="text-gray-400 group-hover:text-neon-blue transition-colors" />
            </div>
            <div className="font-mono text-4xl font-bold text-zinc-800 group-hover:text-zinc-700 transition-colors select-none">
                0{index + 1}
            </div>
        </div>

        {/* Text Content */}
        <h3 className="text-xl font-bold text-white mb-4 font-mono uppercase tracking-wide group-hover:text-neon-blue transition-colors">
            {title}
        </h3>
        
        <p className="text-gray-300 leading-relaxed text-sm border-l-2 border-zinc-800 pl-4 group-hover:border-neon-blue/30 transition-colors flex-grow">
            {description}
        </p>

        {/* Bottom Status Line */}
        <div className="mt-8 pt-6 flex items-center gap-2 border-t border-zinc-900">
            <div className="h-1 flex-1 bg-zinc-800 overflow-hidden">
                <div className="h-full bg-neon-blue w-0 group-hover:w-full transition-all duration-700 ease-out"></div>
            </div>
            <div className="text-[10px] font-mono text-zinc-600 uppercase">Status: Online</div>
        </div>
    </div>
  </div>
);

export const Features: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: "Contamination Free",
      description: "A truly fresh leaderboard. No LLM has seen these problems before. Your rank and rating are purely a measure of your human intellect, untainted by memorization."
    },
    {
      icon: Medal,
      title: "Cash Prizes & Flex",
      description: "Show the world you are contributing to the AGI future. Earn the 'AGI Architect' badge and compete for a $50,000 prize pool distributed to top solvers."
    },
    {
      icon: Code2,
      title: "Code Golf Addiction",
      description: "Hooked on optimization? This is your paradise. Solve complex logic in minimal bytes. If you haven't been addicted to shortening your code yet, you have something in store here."
    }
  ];

  return (
    <section className="py-32 bg-arc-bg relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20 md:text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Why Join the <span className="text-neon-green">Resistance</span>?
          </h2>
          <p className="text-gray-400">
            The era of throwing more compute at the problem is over. It's time for efficient, elegant, and generalized reasoning.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {features.map((feature, idx) => (
            <FeatureCard key={idx} index={idx} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};
