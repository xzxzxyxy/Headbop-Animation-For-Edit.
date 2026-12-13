import React from 'react';
import {
  CharacterDef,
  CharacterId,
  FormDef,
  MotionStyle,
} from '../types/presenter';

interface ControlDeckProps {
  characters: CharacterDef[];
  selectedCharacter: CharacterDef;
  selectedForm: FormDef;
  bpm: number;
  intensity: number;
  motionStyle: MotionStyle;
  onSelectCharacter: (id: CharacterId) => void;
  onSelectForm: (formId: string) => void;
  onChangeBpm: (bpm: number) => void;
  onChangeIntensity: (intensity: number) => void;
  onChangeMotionStyle: (style: MotionStyle) => void;
}

const SPEED_PRESETS = [
  { label: 'Chill 85', bpm: 85 },
  { label: 'Groove 124', bpm: 124 },
  { label: 'Hype 156', bpm: 156 },
  { label: 'Turbo 195', bpm: 195 },
];

const INTENSITY_PRESETS = [
  { label: 'Subtle', value: 35 },
  { label: 'Normal', value: 85 },
  { label: 'Heavy', value: 140 },
  { label: '200%', value: 200 },
];

const MOTION_STYLES: { id: MotionStyle; label: string }[] = [
  { id: 'nod', label: 'Classic Nod' },
  { id: 'sway', label: 'Groove Sway' },
  { id: 'snap', label: 'Hype Snap' },
];

export const ControlDeck: React.FC<ControlDeckProps> = ({
  characters,
  selectedCharacter,
  selectedForm,
  bpm,
  intensity,
  motionStyle,
  onSelectCharacter,
  onSelectForm,
  onChangeBpm,
  onChangeIntensity,
  onChangeMotionStyle,
}) => {
  const speedMultiplier = (bpm / 120).toFixed(2);

  return (
    <aside
      aria-label="Animation controls and character selector"
      className="flex flex-col gap-6 rounded-2xl border border-zinc-800 bg-[#12141B] p-5"
    >
      {/* 1. Headbop Physics Controls */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-zinc-100">
            Motion Parameters
          </h2>
          <span className="font-mono-num text-xs text-zinc-400">
            {speedMultiplier}x tempo
          </span>
        </div>

        {/* Speed Slider */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="headbop-speed" className="font-medium text-zinc-200">
              Headbop Speed
            </label>
            <span className="font-mono-num text-xs font-semibold text-amber-300">
              {bpm} BPM
            </span>
          </div>
          <input
            id="headbop-speed"
            type="range"
            min={45}
            max={220}
            step={1}
            value={bpm}
            onChange={(e) => onChangeBpm(Number(e.target.value))}
            className="studio-slider w-full"
          />
          <div className="grid grid-cols-4 gap-1.5">
            {SPEED_PRESETS.map((preset) => {
              const active = Math.abs(bpm - preset.bpm) <= 2;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onChangeBpm(preset.bpm)}
                  className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Intensity Slider (0% to 200%) */}
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between text-sm">
            <label htmlFor="headbop-intensity" className="font-medium text-zinc-200">
              Headbop Intensity
            </label>
            <span className="font-mono-num text-xs font-semibold text-amber-300">
              {intensity}%
            </span>
          </div>
          <input
            id="headbop-intensity"
            type="range"
            min={0}
            max={200}
            step={1}
            value={intensity}
            onChange={(e) => onChangeIntensity(Number(e.target.value))}
            className="studio-slider w-full"
          />
          <div className="grid grid-cols-4 gap-1.5">
            {INTENSITY_PRESETS.map((preset) => {
              const active = Math.abs(intensity - preset.value) <= 4;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onChangeIntensity(preset.value)}
                  className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Motion Style Curve Selector */}
        <div className="space-y-2 pt-1">
          <span className="block text-sm font-medium text-zinc-200">
            Animation Curve
          </span>
          <div className="grid grid-cols-3 gap-1 rounded-lg bg-zinc-900 p-1">
            {MOTION_STYLES.map((style) => {
              const active = motionStyle === style.id;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => onChangeMotionStyle(style.id)}
                  className={`rounded-md px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? 'bg-zinc-800 text-white shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {style.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <hr className="border-zinc-800/80" />

      {/* 2. Form Selector for Selected Character */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-base font-semibold text-zinc-100 truncate">
            {selectedCharacter.name} Forms
          </h2>
          <span className="font-mono-num text-xs text-zinc-400 shrink-0">
            {selectedCharacter.forms.length}{' '}
            {selectedCharacter.forms.length === 1 ? 'form' : 'forms'}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {selectedCharacter.forms.map((f) => {
            const active = f.id === selectedForm.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onSelectForm(f.id)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  active
                    ? 'border-amber-400 bg-amber-400/15 text-amber-200'
                    : 'border-zinc-800 bg-zinc-900/80 text-zinc-300 hover:border-zinc-700 hover:text-white'
                }`}
              >
                {f.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-zinc-800/80" />

      {/* 3. Character Roster Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-semibold text-zinc-100">
            Character Roster
          </h2>
          <span className="font-mono-num text-xs text-zinc-400">
            {characters.length} characters
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2">
          {characters.map((char) => {
            const isSelected = char.id === selectedCharacter.id;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => onSelectCharacter(char.id)}
                className={`group flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                  isSelected
                    ? 'border-amber-400/70 bg-zinc-900 text-white'
                    : 'border-zinc-800/80 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700 hover:bg-zinc-900/70 hover:text-white'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold truncate">
                    {char.name}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400 truncate">
                    <span className="truncate">{char.series}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num shrink-0">
                      {char.forms.length}
                      {char.forms.length === 1 ? ' form' : ' forms'}
                    </span>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`h-4 w-1 rounded-sm shrink-0 transition-opacity duration-150 ${
                    isSelected ? 'opacity-100' : 'opacity-25 group-hover:opacity-60'
                  }`}
                  style={{
                    backgroundColor: char.accentColor,
                  }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
