import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CHARACTERS, CHARACTER_MAP } from './data/characters';
import { CharacterId, HeadbopRefs, MotionStyle } from './types/presenter';
import { TopBar } from './components/TopBar';
import { StageViewport } from './components/StageViewport';
import { ControlDeck } from './components/ControlDeck';

/** Smooth musical headbop curve: fast down-snap peaking at p=0.24, elastic lift back to 0 */
function bopWave(phaseMod: number, snapSharpness = 0.24): number {
  const p = ((phaseMod % 1) + 1) % 1;
  if (p < snapSharpness) {
    const t = p / snapSharpness;
    return Math.sin(t * (Math.PI / 2));
  }
  const t = (p - snapSharpness) / (1 - snapSharpness);
  return 0.5 * (1 + Math.cos(t * Math.PI));
}

export default function App() {
  const [selectedCharId, setSelectedCharId] = useState<CharacterId>('naruto');
  const [selectedFormId, setSelectedFormId] = useState<string>('baryon');
  const [bpm, setBpm] = useState<number>(136);
  const [intensity, setIntensity] = useState<number>(85);
  const [motionStyle, setMotionStyle] = useState<MotionStyle>('nod');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const selectedCharacter = CHARACTER_MAP[selectedCharId];
  const selectedForm =
    selectedCharacter.forms.find((f) => f.id === selectedFormId) ??
    selectedCharacter.forms[0];

  // Keep refs for 60fps animation loop without restarting rAF on slider drags
  const animConfigRef = useRef({
    bpm,
    intensity,
    motionStyle,
    isPlaying,
    audioEnabled,
  });

  useEffect(() => {
    animConfigRef.current = { bpm, intensity, motionStyle, isPlaying, audioEnabled };
  }, [bpm, intensity, motionStyle, isPlaying, audioEnabled]);

  const rigRefs = useRef<HeadbopRefs>({
    torsoGroup: null,
    headGroup: null,
    hairBackGroup: null,
    hairFrontGroup: null,
    accessoryGroup: null,
    eyesGroup: null,
    auraGroup: null,
    shadowEllipse: null,
    bgPulseGroup: null,
    bgParticlesGroup: null,
  });

  const beatBarRef = useRef<HTMLDivElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const triggerBeatClick = useCallback(() => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.09);

      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch {
      // Ignore Web Audio restrictions cleanly
    }
  }, []);

  // 60fps physics-driven headbop engine (supports 0% - 200% intensity)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();
    let phase = 0;
    let lastBeatIndex = -1;
    let blinkTimer = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const {
        bpm: curBpm,
        intensity: curIntensity,
        motionStyle: curStyle,
        isPlaying: playing,
        audioEnabled: audioOn,
      } = animConfigRef.current;

      const motionScale = prefersReducedMotion ? 0.15 : 1;
      const amp = (curIntensity / 100) * motionScale;

      if (playing) {
        const beatsPerSec = curBpm / 60;
        phase += dt * beatsPerSec;
        blinkTimer += dt;

        const currentBeat = Math.floor(phase);
        if (currentBeat !== lastBeatIndex) {
          lastBeatIndex = currentBeat;
          if (audioOn) {
            triggerBeatClick();
          }
        }
      }

      const p = phase % 1;
      const sharpness = curStyle === 'snap' ? 0.16 : curStyle === 'sway' ? 0.34 : 0.24;

      const headWave = bopWave(phase, sharpness);
      const torsoWave = bopWave(phase - 0.07, sharpness);
      const hairLagWave = bopWave(phase - 0.15, sharpness);
      const swayCycle = Math.sin(phase * Math.PI);
      const altSign = Math.floor(phase) % 2 === 0 ? 1 : -1;

      // Primary head transforms (scales smoothly all the way to 200% intensity)
      const headDropY = headWave * (18 + (curStyle === 'snap' ? 12 : 0)) * amp;
      const headForwardTilt =
        curStyle === 'sway'
          ? swayCycle * 11 * amp
          : curStyle === 'snap'
          ? (headWave * 10 + swayCycle * 4.5 * altSign) * amp
          : (headWave * 7.5 + swayCycle * 2.5) * amp;

      const headSwayX =
        curStyle === 'sway'
          ? swayCycle * 14 * amp
          : curStyle === 'snap'
          ? swayCycle * 5 * amp
          : swayCycle * 3 * amp;

      const squashAmt = Math.min(0.11, headWave * 0.045 * amp);
      const squashX = 1 + squashAmt;
      const squashY = 1 - squashAmt;

      // Torso counter-groove
      const torsoY = torsoWave * 7.5 * amp;
      const torsoTilt =
        curStyle === 'sway'
          ? swayCycle * 4.2 * amp
          : swayCycle * 1.6 * amp;

      // Secondary hair follow-through
      const hairDropY = hairLagWave * 9 * amp;
      const hairRot =
        curStyle === 'sway'
          ? -swayCycle * 6.5 * amp
          : (hairLagWave - headWave) * 14 * amp;

      // Natural periodic blink (~every 3.8s for 110ms)
      const blinkCycle = blinkTimer % 3.8;
      const isBlinking = playing && blinkCycle > 3.68;
      const eyeScaleY = isBlinking ? 0.12 : Math.max(0.76, 1 - headWave * 0.08 * amp);

      const refs = rigRefs.current;

      if (refs.headGroup) {
        refs.headGroup.style.transform = `translate3d(${headSwayX.toFixed(2)}px, ${headDropY.toFixed(
          2
        )}px, 0) rotate(${headForwardTilt.toFixed(2)}deg) scale(${squashX.toFixed(
          4
        )}, ${squashY.toFixed(4)})`;
      }

      if (refs.torsoGroup) {
        refs.torsoGroup.style.transform = `translate3d(${(headSwayX * 0.35).toFixed(
          2
        )}px, ${torsoY.toFixed(2)}px, 0) rotate(${torsoTilt.toFixed(2)}deg)`;
      }

      if (refs.hairBackGroup) {
        refs.hairBackGroup.style.transform = `translate3d(0, ${hairDropY.toFixed(
          2
        )}px, 0) rotate(${hairRot.toFixed(2)}deg) scaleY(${(
          1 +
          hairLagWave * 0.04 * amp
        ).toFixed(4)})`;
      }

      if (refs.hairFrontGroup) {
        refs.hairFrontGroup.style.transform = `translate3d(0, ${(hairDropY * 0.7).toFixed(
          2
        )}px, 0) rotate(${(hairRot * 0.6).toFixed(2)}deg)`;
      }

      if (refs.eyesGroup) {
        refs.eyesGroup.style.transform = `scaleY(${eyeScaleY.toFixed(3)})`;
      }

      if (refs.accessoryGroup) {
        const floatY = Math.sin(phase * Math.PI * 2) * 7 * (0.4 + amp * 0.6);
        refs.accessoryGroup.style.transform = `translate3d(${(headSwayX * 0.5).toFixed(
          2
        )}px, ${(floatY + hairDropY * 0.5).toFixed(2)}px, 0)`;
      }

      if (refs.auraGroup) {
        const auraScale = 1 + headWave * 0.065 * amp;
        refs.auraGroup.style.transform = `scale(${auraScale.toFixed(4)})`;
        refs.auraGroup.style.opacity = Math.min(1, 0.72 + headWave * 0.28 * amp).toFixed(3);
      }

      if (refs.shadowEllipse) {
        const shadowScale = 1 + torsoWave * 0.08 * amp;
        refs.shadowEllipse.style.transform = `scale(${shadowScale.toFixed(3)}, 1)`;
      }

      if (refs.bgPulseGroup) {
        const bgScale = 1 + (1 - headWave) * 0.045 * amp;
        refs.bgPulseGroup.style.transform = `scale(${bgScale.toFixed(4)}) rotate(${(
          phase * 6
        ).toFixed(2)}deg)`;
      }

      if (refs.bgParticlesGroup) {
        const pDrift = Math.sin(phase * Math.PI) * 10 * (0.3 + amp * 0.7);
        refs.bgParticlesGroup.style.transform = `translate3d(0, ${(-pDrift).toFixed(2)}px, 0)`;
      }

      if (beatBarRef.current) {
        beatBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [triggerBeatClick]);

  // Selection handlers
  const handleSelectCharacter = useCallback((id: CharacterId) => {
    const char = CHARACTER_MAP[id];
    setSelectedCharId(id);
    setSelectedFormId(char.forms[0].id);
  }, []);

  const handleStepCharacter = useCallback(
    (dir: -1 | 1) => {
      const idx = CHARACTERS.findIndex((c) => c.id === selectedCharId);
      const nextIdx = (idx + dir + CHARACTERS.length) % CHARACTERS.length;
      const nextChar = CHARACTERS[nextIdx];
      setSelectedCharId(nextChar.id);
      setSelectedFormId(nextChar.forms[0].id);
    },
    [selectedCharId]
  );

  const handleStepForm = useCallback(
    (dir: -1 | 1) => {
      const forms = selectedCharacter.forms;
      if (forms.length <= 1) return;
      const idx = forms.findIndex((f) => f.id === selectedForm.id);
      const nextIdx = (idx + dir + forms.length) % forms.length;
      setSelectedFormId(forms[nextIdx].id);
    },
    [selectedCharacter, selectedForm]
  );

  const handleResetDefaults = useCallback(() => {
    setBpm(selectedForm.defaultBpm ?? 132);
    setIntensity(85);
    setMotionStyle('nod');
    setIsPlaying(true);
  }, [selectedForm]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space') {
        if (tag !== 'BUTTON') {
          e.preventDefault();
          setIsPlaying((prev) => !prev);
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleStepCharacter(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleStepCharacter(-1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        handleStepForm(1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        handleStepForm(-1);
      } else if (e.key === 'Escape') {
        setIsExpanded(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleStepCharacter, handleStepForm]);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#0B0C10] text-zinc-100">
      <TopBar
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onSelectAllCast={() => {
          setSelectedCharId(CHARACTERS[0].id);
          setSelectedFormId(CHARACTERS[0].forms[0].id);
        }}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 sm:px-6 py-6">
        <div
          className={`grid gap-6 items-start ${
            isExpanded
              ? 'grid-cols-1'
              : 'grid-cols-1 lg:grid-cols-[minmax(0,1.65fr)_minmax(340px,1fr)]'
          }`}
        >
          <StageViewport
            character={selectedCharacter}
            form={selectedForm}
            bpm={bpm}
            intensity={intensity}
            isPlaying={isPlaying}
            audioEnabled={audioEnabled}
            isExpanded={isExpanded}
            rigRefs={rigRefs}
            beatBarRef={beatBarRef}
            onPrevCharacter={() => handleStepCharacter(-1)}
            onNextCharacter={() => handleStepCharacter(1)}
            onPrevForm={() => handleStepForm(-1)}
            onNextForm={() => handleStepForm(1)}
            onToggleAudio={() => setAudioEnabled((a) => !a)}
            onToggleExpand={() => setIsExpanded((e) => !e)}
            onResetDefaults={handleResetDefaults}
            onTogglePlay={() => setIsPlaying((p) => !p)}
          />

          <ControlDeck
            characters={CHARACTERS}
            selectedCharacter={selectedCharacter}
            selectedForm={selectedForm}
            bpm={bpm}
            intensity={intensity}
            motionStyle={motionStyle}
            onSelectCharacter={handleSelectCharacter}
            onSelectForm={setSelectedFormId}
            onChangeBpm={setBpm}
            onChangeIntensity={setIntensity}
            onChangeMotionStyle={setMotionStyle}
          />
        </div>
      </main>
    </div>
  );
}
