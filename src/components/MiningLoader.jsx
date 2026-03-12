import { Settings } from 'lucide-react';

export default function MiningLoader() {
  return (
    <div className="flex flex-col items-center justify-center p-10 gap-6">
      <div className="relative flex items-center justify-center">
        {/* Outer Rotating Gear */}
        <Settings 
          size={64} 
          className="text-primary animate-[spin_4s_linear_infinite] opacity-20" 
        />
        
        {/* Inner Drill Head - Positioned in the center of the gear */}
        <div className="absolute flex flex-col items-center">
          <div 
            className="w-6 h-8 bg-primary animate-bounce" 
            style={{ 
              clipPath: 'polygon(50% 100%, 0% 0%, 100% 0%)',
              filter: 'drop-shadow(0 0 8px rgba(250, 204, 21, 0.4))'
            }}
          ></div>
          {/* Subtle "dust" particles under the drill */}
          <div className="w-8 h-1 bg-white/10 rounded-full blur-sm mt-1 animate-pulse"></div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] font-mono tracking-[0.4em] text-primary animate-pulse uppercase">
          Extracting Resources
        </span>
        <div className="w-32 h-[2px] bg-white/5 overflow-hidden">
          <div className="w-full h-full bg-primary animate-[translateX_1.5s_infinite] -translate-x-full"></div>
        </div>
      </div>
    </div>
  );
}