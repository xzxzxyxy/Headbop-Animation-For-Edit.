import React from 'react';
import { HeadbopRefs } from '../../types/presenter';

interface RigProps {
  formId: string;
  rigRefs: React.MutableRefObject<HeadbopRefs>;
}

export const GokuRig: React.FC<RigProps> = ({ formId, rigRefs }) => {
  const isBase = formId === 'base';
  const isSsj = formId === 'ssj';
  const isSsj2 = formId === 'ssj2';
  const isSsj3 = formId === 'ssj3';
  const isSsg = formId === 'ssg';
  const isSsb = formId === 'ssb';
  const isSsbk = formId === 'ssb-kaioken';
  const isUiSign = formId === 'ui-sign';
  const isMui = formId === 'mui';

  const hairFill = isBase
    ? '#0F172A'
    : isUiSign
    ? '#18181B'
    : isMui
    ? '#E2E8F0'
    : isSsg
    ? '#DC2626'
    : isSsb || isSsbk
    ? '#0EA5E9'
    : '#FACC15';

  const eyeFill = isBase
    ? '#0F172A'
    : isSsg
    ? '#EF4444'
    : isSsb || isSsbk
    ? '#38BDF8'
    : isUiSign || isMui
    ? '#CBD5E1'
    : '#10B981';

  const auraPrimary = isBase
    ? 'transparent'
    : isSsg
    ? '#EF4444'
    : isSsb
    ? '#38BDF8'
    : isSsbk
    ? '#F43F5E'
    : isUiSign || isMui
    ? '#E2E8F0'
    : '#FACC15';

  const hasLightning = isSsj2 || isSsj3 || isSsbk || isMui;

  return (
    <g>
      {/* Ki Aura */}
      <g
        ref={(el) => {
          rigRefs.current.auraGroup = el;
        }}
        style={{ transformOrigin: '400px 280px' }}
      >
        {auraPrimary !== 'transparent' && (
          <>
            <path
              d="M240 460 Q210 315 265 185 Q325 85 400 72 Q475 85 535 185 Q590 315 560 460 Z"
              fill={auraPrimary}
              opacity="0.22"
            />
            {isSsbk && (
              <path
                d="M265 450 Q245 310 295 190 Q345 110 400 100 Q455 110 505 190 Q555 310 535 450 Z"
                fill="#0EA5E9"
                opacity="0.3"
              />
            )}
            {hasLightning && (
              <g stroke="#BAE6FD" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8">
                <path d="M250 280 L278 245 L264 240 L292 195" />
                <path d="M550 280 L522 245 L536 240 L508 195" />
              </g>
            )}
          </>
        )}
      </g>

      {/* Torso (Turtle / Whis Gi) */}
      <g
        ref={(el) => {
          rigRefs.current.torsoGroup = el;
        }}
        style={{ transformOrigin: '400px 440px' }}
      >
        {/* Inner blue undershirt (torn/exposed slightly on UI forms) */}
        <path
          d="M272 468 L300 350 Q350 330 400 330 Q450 330 500 350 L528 468 Z"
          fill={isUiSign || isMui ? '#1E3A8A' : '#1D4ED8'}
          stroke="#09090B"
          strokeWidth="3.5"
        />
        {/* Orange Gi shoulders */}
        {!(isUiSign || isMui) && (
          <>
            <path d="M272 468 L300 350 L352 338 L398 430 L398 468 Z" fill="#EA580C" stroke="#09090B" strokeWidth="3.5" />
            <path d="M528 468 L500 350 L448 338 L402 430 L402 468 Z" fill="#EA580C" stroke="#09090B" strokeWidth="3.5" />
          </>
        )}
        {(isUiSign || isMui) && (
          /* Battle-damaged bare chest reveal for UI */
          <path d="M335 344 L400 432 L465 344 L448 336 Q400 350 352 336 Z" fill="#F3C6A5" stroke="#09090B" strokeWidth="3" />
        )}
        {/* Neck */}
        <path d="M376 300 L376 340 Q400 350 424 340 L424 300 Z" fill="#F3C6A5" stroke="#09090B" strokeWidth="3" />
      </g>

      {/* Head Group */}
      <g
        ref={(el) => {
          rigRefs.current.headGroup = el;
        }}
        style={{ transformOrigin: '400px 315px' }}
      >
        {/* Back Hair (SSJ3 cascading mane vs tall upright spiky silhouette) */}
        <g
          ref={(el) => {
            rigRefs.current.hairBackGroup = el;
          }}
          style={{ transformOrigin: '400px 210px' }}
        >
          {isSsj3 ? (
            <path
              d="M275 450 L252 308 L280 210 L252 145 L318 135 L346 58 L400 94 L454 58 L482 135 L548 145 L520 210 L548 308 L525 450 L485 435 L468 290 L332 290 L315 435 Z"
              fill={hairFill}
              stroke="#09090B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          ) : isBase || isSsg || isUiSign ? (
            /* Classic wild Goku tall palm-tree spikes */
            <path
              d="M274 218 L244 174 L302 158 L276 102 L342 118 L366 56 L408 104 L460 54 L478 122 L542 114 L512 168 L554 192 L506 225 L475 245 L325 245 Z"
              fill={hairFill}
              stroke={isUiSign ? '#94A3B8' : '#09090B'}
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          ) : (
            /* Tall upright SSJ / Blue / MUI crown spikes */
            <path
              d="M294 224 L268 148 L318 134 L310 64 L366 102 L400 42 L434 102 L490 64 L482 134 L532 148 L506 224 L476 245 L324 245 Z"
              fill={hairFill}
              stroke="#09090B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          )}
        </g>

        {/* Ears */}
        <path d="M322 232 Q305 232 308 258 Q312 276 328 270 Z" fill="#F3C6A5" stroke="#09090B" strokeWidth="3" />
        <path d="M478 232 Q495 232 492 258 Q488 276 472 270 Z" fill="#F3C6A5" stroke="#09090B" strokeWidth="3" />

        {/* Face */}
        <path
          d="M328 202 Q328 150 400 150 Q472 150 472 202 L468 256 Q456 298 400 315 Q344 298 332 256 Z"
          fill="#F5D0B8"
          stroke="#09090B"
          strokeWidth="3.5"
        />

        {/* Eyes */}
        <g
          ref={(el) => {
            rigRefs.current.eyesGroup = el;
          }}
          style={{ transformOrigin: '400px 236px' }}
        >
          {/* SSJ3 heavy brow ridge */}
          {isSsj3 && (
            <path d="M335 215 Q365 228 400 228 Q435 228 465 215" fill="#F5D0B8" stroke="#09090B" strokeWidth="4" />
          )}

          <path d="M342 232 L384 236 L380 250 Q360 255 344 248 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle cx="364" cy="240" r="8" fill={eyeFill} />
          <circle cx="364" cy="240" r="3.5" fill="#09090B" />

          <path d="M458 232 L416 236 L420 250 Q440 255 456 248 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle cx="436" cy="240" r="8" fill={eyeFill} />
          <circle cx="436" cy="240" r="3.5" fill="#09090B" />

          {!isSsj3 && (
            <>
              <path d="M338 222 L386 230" stroke={hairFill} strokeWidth="4.5" strokeLinecap="round" />
              <path d="M462 222 L414 230" stroke={hairFill} strokeWidth="4.5" strokeLinecap="round" />
            </>
          )}
        </g>

        {/* Nose & Confident Saiyan Smirk */}
        <path d="M398 250 L395 264 L403 266" fill="none" stroke="#B97A57" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M378 286 Q400 295 422 282" fill="none" stroke="#09090B" strokeWidth="3" strokeLinecap="round" />

        {/* Layer 2: Solid Scalp Hair Cap (prevents any bald spot between spikes) */}
        <path
          d="M322 204 Q324 134 400 128 Q476 134 478 204 L466 184 Q400 172 334 184 Z"
          fill={hairFill}
          stroke={isUiSign ? '#94A3B8' : '#09090B'}
          strokeWidth="2.8"
        />

        {/* Layer 3: Mid-Crown Spikes + Front Forehead Bangs */}
        <g
          ref={(el) => {
            rigRefs.current.hairFrontGroup = el;
          }}
          style={{ transformOrigin: '400px 175px' }}
        >
          {/* Mid-crown layered spikes */}
          <path
            d="M314 198 L322 134 L354 150 L380 100 L400 146 L420 100 L446 150 L478 134 L486 198 Q400 168 314 198 Z"
            fill={hairFill}
            stroke={isUiSign ? '#94A3B8' : '#09090B'}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Front forehead bangs */}
          <path
            d="M318 204 L338 156 L360 208 L382 142 L402 202 L422 142 L444 208 L464 156 L482 204 L464 148 L400 132 L336 148 Z"
            fill={hairFill}
            stroke={isUiSign ? '#94A3B8' : '#09090B'}
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
};
