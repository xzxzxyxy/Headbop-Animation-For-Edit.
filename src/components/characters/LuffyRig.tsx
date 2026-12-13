import React from 'react';
import { HeadbopRefs } from '../../types/presenter';

interface RigProps {
  formId: string;
  rigRefs: React.MutableRefObject<HeadbopRefs>;
}

export const LuffyRig: React.FC<RigProps> = ({ formId, rigRefs }) => {
  const isGear5 = formId === 'gear-5';

  return (
    <g>
      {/* Aura & Drums of Liberation rings for Gear 5 */}
      <g
        ref={(el) => {
          rigRefs.current.auraGroup = el;
        }}
        style={{ transformOrigin: '400px 280px' }}
      >
        {isGear5 && (
          <>
            <circle cx="400" cy="270" r="158" fill="#F8FAFC" opacity="0.09" />
            <path
              d="M250 220 L275 190 L262 190 L285 155"
              stroke="#FACC15"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
            <path
              d="M550 220 L525 190 L538 190 L515 155"
              stroke="#FACC15"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
          </>
        )}
      </g>

      {/* Torso */}
      <g
        ref={(el) => {
          rigRefs.current.torsoGroup = el;
        }}
        style={{ transformOrigin: '400px 440px' }}
      >
        {/* Bare chest + X scar */}
        <path
          d="M295 468 L315 352 Q355 335 400 335 Q445 335 485 352 L505 468 Z"
          fill={isGear5 ? '#F5D0B8' : '#F3C6A5'}
          stroke="#09090B"
          strokeWidth="3.5"
        />
        {/* X scar on chest */}
        <path
          d="M376 382 L424 430 M424 382 L376 430"
          stroke="#D97757"
          strokeWidth="9"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* Red open coat / vest (White in Gear 5) */}
        <path
          d="M275 468 L298 348 L354 340 L345 468 Z"
          fill={isGear5 ? '#F8FAFC' : '#DC2626'}
          stroke="#09090B"
          strokeWidth="3.5"
        />
        <path
          d="M525 468 L502 348 L446 340 L455 468 Z"
          fill={isGear5 ? '#F8FAFC' : '#DC2626'}
          stroke="#09090B"
          strokeWidth="3.5"
        />
        {/* Yellow or Purple Sash */}
        <path
          d="M312 444 Q400 458 488 444 L494 468 L306 468 Z"
          fill={isGear5 ? '#A855F7' : '#FACC15'}
          stroke="#09090B"
          strokeWidth="3"
        />
        {/* Neck */}
        <path d="M378 302 L378 342 Q400 352 422 342 L422 302 Z" fill={isGear5 ? '#F5D0B8' : '#F3C6A5'} stroke="#09090B" strokeWidth="3" />
      </g>

      {/* Gear 5 Hagoromo floating cloud scarf behind shoulders */}
      <g
        ref={(el) => {
          rigRefs.current.accessoryGroup = el;
        }}
        style={{ transformOrigin: '400px 300px' }}
      >
        {isGear5 ? (
          <g fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="3">
            <circle cx="275" cy="340" r="28" />
            <circle cx="255" cy="300" r="24" />
            <circle cx="275" cy="260" r="22" />
            <circle cx="525" cy="340" r="28" />
            <circle cx="545" cy="300" r="24" />
            <circle cx="525" cy="260" r="22" />
            <path d="M275 365 Q400 398 525 365" fill="none" stroke="#F8FAFC" strokeWidth="20" strokeLinecap="round" />
          </g>
        ) : (
          /* Straw hat hanging behind neck when in Gear 1? Let's put Straw Hat ON his head in Gear 1! */
          <g />
        )}
      </g>

      {/* Head Group */}
      <g
        ref={(el) => {
          rigRefs.current.headGroup = el;
        }}
        style={{ transformOrigin: '400px 315px' }}
      >
        {/* Back Hair */}
        <g
          ref={(el) => {
            rigRefs.current.hairBackGroup = el;
          }}
          style={{ transformOrigin: '400px 215px' }}
        >
          {isGear5 ? (
            <g fill="#F8FAFC" stroke="#09090B" strokeWidth="3.5">
              <circle cx="332" cy="185" r="38" />
              <circle cx="372" cy="148" r="44" />
              <circle cx="428" cy="148" r="44" />
              <circle cx="468" cy="185" r="38" />
              <circle cx="315" cy="232" r="28" />
              <circle cx="485" cy="232" r="28" />
            </g>
          ) : (
            <path
              d="M312 225 Q315 145 400 140 Q485 145 488 225 L470 250 L330 250 Z"
              fill="#18181B"
              stroke="#09090B"
              strokeWidth="3.5"
            />
          )}
        </g>

        {/* Ears */}
        <path d="M322 232 Q305 232 308 258 Q312 276 328 270 Z" fill="#F3C6A5" stroke="#09090B" strokeWidth="3" />
        <path d="M478 232 Q495 232 492 258 Q488 276 472 270 Z" fill="#F3C6A5" stroke="#09090B" strokeWidth="3" />

        {/* Face */}
        <path
          d="M326 202 Q326 150 400 150 Q474 150 474 202 L472 254 Q465 298 400 315 Q335 298 328 254 Z"
          fill="#F5D0B8"
          stroke="#09090B"
          strokeWidth="3.5"
        />

        {/* Signature scar under left eye */}
        <path d="M346 258 Q356 266 368 263" fill="none" stroke="#09090B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M352 257 L350 266 M362 259 L360 268" stroke="#09090B" strokeWidth="2" strokeLinecap="round" />

        {/* Eyes */}
        <g
          ref={(el) => {
            rigRefs.current.eyesGroup = el;
          }}
          style={{ transformOrigin: '400px 236px' }}
        >
          {isGear5 ? (
            <>
              {/* Gear 5 swirling crimson/pink ring eyes & swirly brows */}
              <circle cx="362" cy="236" r="15" fill="#FFFFFF" stroke="#09090B" strokeWidth="3" />
              <circle cx="362" cy="236" r="8" fill="#EF4444" />
              <circle cx="362" cy="236" r="4" fill="#FDE047" />
              <circle cx="438" cy="236" r="15" fill="#FFFFFF" stroke="#09090B" strokeWidth="3" />
              <circle cx="438" cy="236" r="8" fill="#EF4444" />
              <circle cx="438" cy="236" r="4" fill="#FDE047" />
              {/* Swirly cloud eyebrows */}
              <path d="M342 214 Q362 204 378 214" fill="none" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M458 214 Q438 204 422 214" fill="none" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="362" cy="236" r="13" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.8" />
              <circle cx="362" cy="236" r="6" fill="#09090B" />
              <circle cx="365" cy="233" r="2.2" fill="#FFFFFF" />
              <circle cx="438" cy="236" r="13" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.8" />
              <circle cx="438" cy="236" r="6" fill="#09090B" />
              <circle cx="441" cy="233" r="2.2" fill="#FFFFFF" />
              <path d="M345 216 Q362 210 378 218" fill="none" stroke="#09090B" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M455 216 Q438 210 422 218" fill="none" stroke="#09090B" strokeWidth="3.5" strokeLinecap="round" />
            </>
          )}
        </g>

        {/* Nose & Huge Joyful Grin */}
        <path d="M398 248 L395 262 L404 264" fill="none" stroke="#B97A57" strokeWidth="2.5" strokeLinecap="round" />
        <path
          d={
            isGear5
              ? 'M356 276 Q400 314 444 276 Q400 286 356 276 Z'
              : 'M364 278 Q400 306 436 278 Q400 284 364 278 Z'
          }
          fill="#FFFFFF"
          stroke="#09090B"
          strokeWidth="3"
        />

        {/* Front Hair & Iconic Straw Hat (Gear 1) or Nika Cloud Curls (Gear 5) */}
        <g
          ref={(el) => {
            rigRefs.current.hairFrontGroup = el;
          }}
          style={{ transformOrigin: '400px 180px' }}
        >
          {isGear5 ? (
            <g fill="#F8FAFC" stroke="#09090B" strokeWidth="3">
              <path d="M332 195 Q348 158 375 182 Q400 150 425 182 Q452 158 468 195 Q445 208 422 190 Q400 215 378 190 Q355 208 332 195 Z" />
            </g>
          ) : (
            <>
              {/* Messy black bangs */}
              <path
                d="M324 205 L342 178 L356 208 L376 172 L396 208 L415 170 L435 208 L455 178 L476 205 L465 162 L335 162 Z"
                fill="#18181B"
                stroke="#09090B"
                strokeWidth="3"
              />
              {/* Straw Hat */}
              <ellipse cx="400" cy="158" rx="115" ry="26" fill="#FACC15" stroke="#09090B" strokeWidth="3.5" />
              <path
                d="M332 152 Q342 86 400 84 Q458 86 468 152 Z"
                fill="#FDE047"
                stroke="#09090B"
                strokeWidth="3.5"
              />
              {/* Iconic Red Ribbon */}
              <path
                d="M334 142 Q400 156 466 142 L468 156 Q400 170 332 156 Z"
                fill="#DC2626"
                stroke="#09090B"
                strokeWidth="2.5"
              />
            </>
          )}
        </g>
      </g>
    </g>
  );
};
