import React from 'react';
import { HeadbopRefs } from '../../types/presenter';

interface RigProps {
  characterId: 'light' | 'l';
  rigRefs: React.MutableRefObject<HeadbopRefs>;
}

export const DeathNoteRig: React.FC<RigProps> = ({ characterId, rigRefs }) => {
  const isLight = characterId === 'light';

  return (
    <g>
      {/* Aura */}
      <g
        ref={(el) => {
          rigRefs.current.auraGroup = el;
        }}
        style={{ transformOrigin: '400px 290px' }}
      >
        <circle
          cx="400"
          cy="275"
          r="140"
          fill={isLight ? '#DC2626' : '#3B82F6'}
          opacity="0.1"
        />
      </g>

      {/* Torso */}
      <g
        ref={(el) => {
          rigRefs.current.torsoGroup = el;
        }}
        style={{ transformOrigin: '400px 440px' }}
      >
        {isLight ? (
          <>
            {/* Light Yagami Beige/Tan School Blazer & Red Tie */}
            <path
              d="M275 468 L306 352 Q352 332 400 332 Q448 332 494 352 L525 468 Z"
              fill="#C2A37A"
              stroke="#09090B"
              strokeWidth="3.5"
            />
            <path d="M362 340 L400 442 L438 340 Z" fill="#F8FAFC" stroke="#09090B" strokeWidth="2.5" />
            {/* Crimson Tie */}
            <path d="M391 348 L409 348 L414 432 L400 452 L386 432 Z" fill="#B91C1C" stroke="#09090B" strokeWidth="2.5" />
            {/* Blazer Lapels */}
            <path d="M342 340 L372 442 L352 382 L334 366 Z" fill="#A68860" stroke="#09090B" strokeWidth="2.5" />
            <path d="M458 340 L428 442 L448 382 L466 366 Z" fill="#A68860" stroke="#09090B" strokeWidth="2.5" />
          </>
        ) : (
          <>
            {/* L Lawliet Oversized White Long-Sleeve Shirt */}
            <path
              d="M268 468 L298 352 Q348 335 400 335 Q452 335 502 352 L532 468 Z"
              fill="#F1F5F9"
              stroke="#09090B"
              strokeWidth="3.5"
            />
            <path d="M365 342 Q400 364 435 342" fill="none" stroke="#94A3B8" strokeWidth="3" />
            <path d="M330 390 Q355 415 342 468 M470 390 Q445 415 458 468" fill="none" stroke="#CBD5E1" strokeWidth="3" />
          </>
        )}
        {/* Neck */}
        <path
          d="M378 302 L378 342 Q400 352 422 342 L422 302 Z"
          fill={isLight ? '#FBE3D3' : '#F3ECE8'}
          stroke="#09090B"
          strokeWidth="3"
        />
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
          {isLight ? (
            <path
              d="M306 242 L298 168 L334 138 L364 98 L400 118 L436 98 L466 138 L502 168 L494 242 L475 276 L325 276 Z"
              fill="#78350F"
              stroke="#09090B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M294 235 L306 168 L292 128 L344 118 L366 74 L400 104 L434 74 L456 118 L508 128 L494 168 L506 235 L475 268 L325 268 Z"
              fill="#0F172A"
              stroke="#09090B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          )}
        </g>

        {/* Ears */}
        <path d="M324 232 Q308 234 311 258 Q314 274 328 270 Z" fill={isLight ? '#FBE3D3' : '#F3ECE8'} stroke="#09090B" strokeWidth="3" />
        <path d="M476 232 Q492 234 489 258 Q486 274 472 270 Z" fill={isLight ? '#FBE3D3' : '#F3ECE8'} stroke="#09090B" strokeWidth="3" />

        {/* Face */}
        <path
          d="M328 202 Q328 150 400 150 Q472 150 472 202 L468 258 Q458 298 400 315 Q342 298 332 258 Z"
          fill={isLight ? '#FDE8DA' : '#F6F0EC'}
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
          {isLight ? (
            <>
              {/* Sharp calculating Kira crimson-brown eyes */}
              <path d="M342 232 L382 236 L378 250 Q360 255 344 248 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
              <circle cx="362" cy="240" r="8" fill="#B91C1C" />
              <circle cx="362" cy="240" r="3.8" fill="#09090B" />
              <circle cx="365" cy="237" r="2" fill="#FFFFFF" />

              <path d="M458 232 L418 236 L422 250 Q440 255 456 248 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
              <circle cx="438" cy="240" r="8" fill="#B91C1C" />
              <circle cx="438" cy="240" r="3.8" fill="#09090B" />
              <circle cx="441" cy="237" r="2" fill="#FFFFFF" />

              <path d="M338 220 L384 228" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M462 220 L416 228" stroke="#451A03" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : (
            <>
              {/* L's prominent dark layered eyebags */}
              <path d="M339 245 Q360 264 382 246 Q360 256 339 245 Z" fill="#475569" opacity="0.55" />
              <path d="M418 246 Q440 264 461 245 Q440 256 418 246 Z" fill="#475569" opacity="0.55" />
              <path d="M340 252 Q360 265 381 252" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
              <path d="M345 259 Q360 268 376 259" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
              <path d="M419 252 Q440 265 460 252" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
              <path d="M424 259 Q440 268 455 259" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" />

              {/* Smaller intense analytical eyes */}
              <ellipse cx="360" cy="239" rx="11" ry="9.5" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.8" />
              <circle cx="360" cy="239" r="5.2" fill="#0F172A" />
              <circle cx="362" cy="237" r="1.5" fill="#FFFFFF" />

              <ellipse cx="440" cy="239" rx="11" ry="9.5" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.8" />
              <circle cx="440" cy="239" r="5.2" fill="#0F172A" />
              <circle cx="442" cy="237" r="1.5" fill="#FFFFFF" />

              <path d="M342 224 Q360 220 378 226" fill="none" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M458 224 Q440 220 422 226" fill="none" stroke="#09090B" strokeWidth="2.8" strokeLinecap="round" />
            </>
          )}
        </g>

        {/* Nose & Mouth */}
        <path d="M399 250 L396 265 L403 267" fill="none" stroke="#C4A495" strokeWidth="2" strokeLinecap="round" />
        <path
          d={isLight ? 'M380 284 Q400 294 424 280' : 'M386 286 L414 286'}
          fill="none"
          stroke="#09090B"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Layer 2: Solid Scalp Hair Cap (positioned lower on L) */}
        <path
          d={
            isLight
              ? 'M322 214 Q324 134 400 128 Q476 134 478 214 L466 186 Q400 174 334 186 Z'
              : 'M318 224 Q322 138 400 132 Q478 138 482 224 L468 198 Q400 186 332 198 Z'
          }
          fill={isLight ? '#78350F' : '#0F172A'}
          stroke="#09090B"
          strokeWidth="2.8"
        />

        {/* Layer 3: Mid-Crown Volume + Front Bangs */}
        <g
          ref={(el) => {
            rigRefs.current.hairFrontGroup = el;
          }}
          style={{ transformOrigin: '400px 180px' }}
        >
          {isLight ? (
            <>
              <path
                d="M316 202 L326 142 L356 164 L380 116 L400 156 L420 116 L444 164 L474 142 L484 202 Q400 176 316 202 Z"
                fill="#78350F"
                stroke="#09090B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M320 218 L334 166 L356 196 L380 154 L400 198 L420 154 L444 196 L466 166 L480 218 L465 186 L448 228 L428 182 L404 226 L384 182 L362 228 L342 186 Z"
                fill="#92400E"
                stroke="#09090B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            </>
          ) : (
            <>
              {/* L's messy crown & lower forehead bangs */}
              <path
                d="M308 216 L318 148 L348 168 L374 122 L400 162 L426 122 L452 168 L482 148 L492 216 Q400 188 308 216 Z"
                fill="#0F172A"
                stroke="#09090B"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M312 232 L324 178 L342 224 L364 168 L384 226 L400 164 L416 226 L436 168 L458 224 L476 178 L488 232 L470 186 L400 176 L330 186 Z"
                fill="#0F172A"
                stroke="#09090B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            </>
          )}
        </g>
      </g>

      {/* Iconic Prop: Floating Red Apple for Light / Sugar Cube for L */}
      <g
        ref={(el) => {
          rigRefs.current.accessoryGroup = el;
        }}
        style={{ transformOrigin: '400px 280px' }}
      >
        {isLight ? (
          <g transform="translate(528, 325)">
            <circle cx="0" cy="0" r="18" fill="#DC2626" stroke="#09090B" strokeWidth="2.5" />
            <path d="M-2 -18 Q4 -28 10 -24" fill="none" stroke="#451A03" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-6" cy="-6" rx="4" ry="7" fill="#FCA5A5" opacity="0.55" transform="rotate(-20 -6 -6)" />
          </g>
        ) : (
          <g transform="translate(272, 332) rotate(-12)">
            <rect x="-12" y="-12" width="24" height="24" rx="3" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.5" />
            <rect x="-6" y="-6" width="6" height="6" fill="#CBD5E1" opacity="0.6" />
          </g>
        )}
      </g>
    </g>
  );
};
