import React from 'react';
import { Github, Twitter, Disc, Code } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-zinc-900 pt-16 pb-8 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          
          <div>
            <div className="flex items-center gap-2 mb-2">
                <Code className="text-neon-blue" size={24} />
                <h3 className="text-xl font-bold text-white tracking-widest">ARC AGI 2.5</h3>
            </div>
            <p className="text-gray-500 text-sm font-mono max-w-xs">
                Pushing the boundaries of machine intelligence through code golf.
            </p>
          </div>

          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 flex items-center justify-center border border-zinc-800 text-gray-400 hover:text-white hover:border-white hover:bg-white/10 transition-all duration-300 rounded-sm">
                <Github size={18} />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center border border-zinc-800 text-gray-400 hover:text-neon-blue hover:border-neon-blue hover:bg-neon-blue/10 transition-all duration-300 rounded-sm">
                <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 flex items-center justify-center border border-zinc-800 text-gray-400 hover:text-neon-purple hover:border-neon-purple hover:bg-neon-purple/10 transition-all duration-300 rounded-sm">
                <Disc size={18} />
            </a>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600 font-mono uppercase">
          <div>
            © 2024 Unofficial Community. Not affiliated with ARC Foundation.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-400">Terms_of_Service</a>
            <a href="#" className="hover:text-zinc-400">Privacy_Protocol</a>
          </div>
        </div>
      </div>
    </footer>
  );
};