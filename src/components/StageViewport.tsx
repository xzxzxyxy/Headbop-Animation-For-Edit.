import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  RotateCcw,
} from 'lucide-react';
import { CharacterDef, FormDef, HeadbopRefs } from '../types/presenter';
import { StageBackground } from './backgrounds/StageBackground';
import { CharacterRigRenderer } from './characters/CharacterRigRenderer';

interface StageViewportProps {
  character: CharacterDef;
  form: FormDef;
  bpm: number;
  intensity: number;
  isPlaying: boolean;
  audioEnabled: boolean;
  isExpanded: boolean;
  rigRefs: React.RefObject<HeadbopRefs>;
  beatBarRef: React.RefObject<HTMLDivElement | null>;
  onPrevCharacter: () => void;
  onNextCharacter: () => void;
  onPrevForm: () => void;
  onNextForm: () => void;
  onToggleAudio: () => void;
  onToggleExpand: () => void;
  onResetDefaults: () => void;
  onTogglePlay: () => void;
}

export const StageViewport: React.FC<StageViewportProps> = ({
  character,
  form,
  bpm,
  intensity,
  isPlaying,
  audioEnabled,
  isExpanded,
  rigRefs,
  beatBarRef,
  onPrevCharacter,
  onNextCharacter,
  onPrevForm,
  onNextForm,
  onToggleAudio,
  onToggleExpand,
  onResetDefaults,
  onTogglePlay,
}) => {
  const bgPulseRef = React.useRef<SVGGElement | null>(null);
  const bgParticlesRef = React.useRef<SVGGElement | null>(null);

  // Sync background refs into shared rigRefs for 60fps rAF updates
  React.useLayoutEffect(() => {
    rigRefs.current.bgPulseGroup = bgPulseRef.current;
    rigRefs.current.bgParticlesGroup = bgParticlesRef.current;
  });

  return (
    <section
      aria-label="Animation stage"
      className="flex flex-col rounded-2xl border border-zinc-800 bg-[#12141B] overflow-hidden"
    >
      {/* Interactive SVG Stage */}
      <div
        onClick={onTogglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onTogglePlay();
          }
        }}
        aria-label={`${character.name} (${form.label}) stage. Click to ${isPlaying ? 'pause' : 'play'} animation.`}
        className={`relative w-full aspect-[16/10] cursor-pointer select-none overflow-hidden bg-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 ${
          isExpanded ? 'max-h-[78vh]' : 'max-h-[640px]'
        }`}
      >
        <svg
          viewBox="0 0 800 540"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full block"
        >
          <StageBackground
            themeId={form.bgThemeId}
            accentColor={form.accentColor}
            secondaryColor={form.secondaryColor}
            bgPulseRef={bgPulseRef}
            bgParticlesRef={bgParticlesRef}
          />
          <CharacterRigRenderer
            characterId={character.id}
            formId={form.id}
            rigRefs={rigRefs}
          />
        </svg>

        {!isExpanded && (
          <>
            {/* Measured bottom scrim for crisp WCAG AA legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
            />

            {/* Character & Scene Readout */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-6 pb-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
                  <span>{character.series}</span>
                  <span aria-hidden="true">·</span>
                  <span>{form.sceneLabel}</span>
                </div>
                <h1 className="font-display mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white truncate">
                  {character.name}
                </h1>
                <p className="text-sm text-zinc-300 truncate">
                  {form.label} — {form.subtitle}
                </p>
              </div>

              <div className="hidden sm:flex flex-col items-end shrink-0 text-right">
                <span className="font-mono-num text-lg font-semibold text-white">
                  {bpm} BPM
                </span>
                <span className="font-mono-num text-xs text-zinc-300">
                  {intensity}% Intensity
                </span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Beat Phase Progress Bar */}
      <div className="h-1 w-full bg-zinc-900 overflow-hidden">
        <div
          ref={beatBarRef}
          className="h-full w-full origin-left"
          style={{
            backgroundColor: form.accentColor,
            transform: 'scaleX(0)',
          }}
        />
      </div>

      {/* Stage Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 px-4 py-3 bg-[#12141B]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrevCharacter}
            aria-label="Previous character"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Prev Cast
          </button>
          <button
            type="button"
            onClick={onNextCharacter}
            aria-label="Next character"
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-200 hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Next Cast
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          {character.forms.length > 1 && (
            <div className="hidden sm:flex items-center gap-1.5 ml-2 pl-3 border-l border-zinc-800">
              <button
                type="button"
                onClick={onPrevForm}
                aria-label="Previous form"
                className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono-num text-xs text-zinc-400 px-1 whitespace-nowrap">
                Form {character.forms.findIndex((f) => f.id === form.id) + 1}/{character.forms.length}
              </span>
              <button
                type="button"
                onClick={onNextForm}
                aria-label="Next form"
                className="rounded-lg border border-zinc-800 bg-zinc-900/70 p-2 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={audioEnabled}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
              audioEnabled
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                : 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:bg-zinc-800'
            }`}
          >
            {audioEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            Beat Audio
          </button>

          <button
            type="button"
            onClick={onResetDefaults}
            aria-label="Reset speed and intensity"
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>

          <button
            type="button"
            onClick={onToggleExpand}
            aria-pressed={isExpanded}
            aria-label={isExpanded ? 'Exit wide stage' : 'Expand stage'}
            className="hidden lg:inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-xs font-medium text-zinc-300 hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {isExpanded ? (
              <Minimize2 className="h-3.5 w-3.5" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" />
            )}
            {isExpanded ? 'Split View' : 'Wide Stage'}
          </button>
        </div>
      </div>
    </section>
  );
};
