import React from 'react';
import { Play, Pause } from 'lucide-react';

interface TopBarProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSelectAllCast: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  isPlaying,
  onTogglePlay,
  onSelectAllCast,
}) => {
  return (
    <header className="w-full border-b border-zinc-800/80 bg-[#0B0C10]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3.5">
        {/* All Cast */}
        <button
          type="button"
          onClick={onSelectAllCast}
          className="relative py-1 text-sm font-semibold text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
        >
          All Cast
          <span
            aria-hidden="true"
            className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-amber-400"
          />
        </button>

        {/* Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onTogglePlay}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-semibold text-zinc-950 hover:bg-amber-300 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 fill-current" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                Play
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
