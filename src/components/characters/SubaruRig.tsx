import React from 'react';
import { HeadbopRefs } from '../../types/presenter';

interface RigProps {
  formId: string;
  rigRefs: React.MutableRefObject<HeadbopRefs>;
}

export const SubaruRig: React.FC<RigProps> = ({ formId, rigRefs }) => {
  const isS4 = formId === 's4';
  const hairColor = isS4 ? '#232730' : '#18181B';
  const hairMid = isS4 ? '#2F3542' : '#222226';

  return (
    <g>
      {/* Return by Death / Mage Tower Aura */}
      <g
        ref={(el) => {
          rigRefs.current.auraGroup = el;
        }}
        style={{ transformOrigin: '400px 300px' }}
      >
        <path
          d="M275 390 Q245 310 285 235 Q275 305 310 365 Z"
          fill={isS4 ? '#10B981' : '#9333EA'}
          opacity="0.24"
        />
        <path
          d="M525 390 Q555 310 515 235 Q525 305 490 365 Z"
          fill={isS4 ? '#F59E0B' : '#9333EA'}
          opacity="0.24"
        />
      </g>

      {/* Torso & Outfit */}
      <g
        ref={(el) => {
          rigRefs.current.torsoGroup = el;
        }}
        style={{ transformOrigin: '400px 440px' }}
      >
        {isS4 ? (
          <>
            {/* S4 Mage Tower Arc Outfit (matching reference: Black undershirt, Khaki vest, Forest Green cloak/coat, Brown strap, Golden-Orange scarf) */}
            {/* Khaki/Tan under-vest & black inner shirt */}
            <path
              d="M272 468 L300 352 Q348 332 400 332 Q452 332 500 352 L528 468 Z"
              fill="#B39B76"
              stroke="#09090B"
              strokeWidth="3.5"
            />
            <path
              d="M366 338 L400 420 L434 338 Z"
              fill="#18181B"
              stroke="#09090B"
              strokeWidth="2.5"
            />
            {/* Diagonal brown leather strap */}
            <path
              d="M448 340 L488 468 L466 468 L428 344 Z"
              fill="#6B4426"
              stroke="#09090B"
              strokeWidth="2.5"
            />
            {/* Forest Green Outer Coat / Cloak */}
            <path
              d="M254 468 L286 346 Q334 328 368 342 L352 468 Z"
              fill="#2E6B4E"
              stroke="#09090B"
              strokeWidth="3.5"
            />
            <path
              d="M546 468 L514 346 Q466 328 432 342 L448 468 Z"
              fill="#2E6B4E"
              stroke="#09090B"
              strokeWidth="3.5"
            />
            {/* Green coat fold highlights */}
            <path d="M292 365 Q318 405 304 466" fill="none" stroke="#1E4D36" strokeWidth="4" strokeLinecap="round" />
            <path d="M508 365 Q482 405 496 466" fill="none" stroke="#1E4D36" strokeWidth="4" strokeLinecap="round" />

            {/* Golden-Orange Scarf Knot peeking behind left neck/shoulder */}
            <path
              d="M340 318 Q294 274 282 308 Q276 336 330 344 Z"
              fill="#ECA044"
              stroke="#09090B"
              strokeWidth="3"
            />
            {/* Golden-Orange Wrapped Neck Scarf */}
            <path
              d="M330 330 Q400 368 470 330 L466 368 Q400 402 334 368 Z"
              fill="#ECA044"
              stroke="#09090B"
              strokeWidth="3.2"
            />
            <path
              d="M342 352 Q400 382 458 352"
              fill="none"
              stroke="#C97822"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            {/* S1 Black, White & Orange Tracksuit */}
            <path
              d="M275 468 L304 352 Q348 332 400 332 Q452 332 496 352 L525 468 Z"
              fill="#18181B"
              stroke="#09090B"
              strokeWidth="3.5"
            />
            <path d="M306 354 L358 344 L362 468 L280 468 Z" fill="#27272A" />
            <path d="M355 344 L375 342 L375 468 L355 468 Z" fill="#F8FAFC" />
            <path d="M425 342 L445 344 L445 468 L425 468 Z" fill="#F8FAFC" />
            <path d="M304 354 Q330 342 355 344 L344 374 L296 384 Z" fill="#F97316" stroke="#09090B" strokeWidth="2.5" />
            <path d="M496 354 Q470 342 445 344 L456 374 L504 384 Z" fill="#F97316" stroke="#09090B" strokeWidth="2.5" />
            <path d="M352 325 L400 342 L448 325 L442 358 L400 374 L358 358 Z" fill="#F8FAFC" stroke="#09090B" strokeWidth="3" />
            <line x1="400" y1="342" x2="400" y2="468" stroke="#F97316" strokeWidth="4" />
          </>
        )}
        {/* Neck */}
        <path d="M376 300 L376 340 Q400 350 424 340 L424 300 Z" fill="#FAD7C4" stroke="#09090B" strokeWidth="3" />
        <path d="M376 306 Q400 324 424 306 L424 322 Q400 335 376 322 Z" fill="#E5B298" />
      </g>

      {/* Head Group */}
      <g
        ref={(el) => {
          rigRefs.current.headGroup = el;
        }}
        style={{ transformOrigin: '400px 315px' }}
      >
        {/* Layer 1: Back tall standing spiky hair */}
        <g
          ref={(el) => {
            rigRefs.current.hairBackGroup = el;
          }}
          style={{ transformOrigin: '400px 215px' }}
        >
          <path
            d="M302 226 L292 156 L332 136 L354 88 L398 112 L436 86 L464 134 L506 154 L498 226 L472 246 L328 246 Z"
            fill={hairColor}
            stroke="#09090B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Ears */}
        <path d="M322 232 Q305 232 308 256 Q312 274 328 270 Z" fill="#FAD7C4" stroke="#09090B" strokeWidth="3" />
        <path d="M478 232 Q495 232 492 256 Q488 274 472 270 Z" fill="#FAD7C4" stroke="#09090B" strokeWidth="3" />

        {/* Face */}
        <path
          d="M325 200 Q325 148 400 148 Q475 148 475 200 L473 255 Q468 296 400 315 Q332 296 327 255 Z"
          fill="#FDE2D2"
          stroke="#09090B"
          strokeWidth="3.5"
        />

        {/* Eyes */}
        <g
          ref={(el) => {
            rigRefs.current.eyesGroup = el;
          }}
          style={{ transformOrigin: '400px 238px' }}
        >
          <path d="M342 232 Q362 224 380 232 L378 252 Q362 258 344 250 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle cx="362" cy="240" r="8.5" fill="#451A03" />
          <circle cx="362" cy="240" r="4" fill="#09090B" />
          <circle cx="365" cy="236" r="2.5" fill="#FFFFFF" />

          <path d="M458 232 Q438 224 420 232 L422 252 Q438 258 456 250 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle cx="438" cy="240" r="8.5" fill="#451A03" />
          <circle cx="438" cy="240" r="4" fill="#09090B" />
          <circle cx="441" cy="236" r="2.5" fill="#FFFFFF" />

          <path d="M338 219 L384 224" stroke="#09090B" strokeWidth="4" strokeLinecap="round" />
          <path d="M462 219 L416 224" stroke="#09090B" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Nose & determined grin */}
        <path d="M398 252 L395 266 L403 268" fill="none" stroke="#C28D73" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M380 284 Q400 296 422 282" fill="none" stroke="#09090B" strokeWidth="3" strokeLinecap="round" />

        {/* Layer 2: Solid Scalp Hair Cap (eliminates any bald spot above forehead) */}
        <path
          d="M320 212 Q322 132 400 128 Q478 132 480 212 L468 186 Q400 174 332 186 Z"
          fill={hairColor}
          stroke="#09090B"
          strokeWidth="3"
        />

        {/* Layer 3: Front & Mid-Crown Spiky Hair Tufts */}
        <g
          ref={(el) => {
            rigRefs.current.hairFrontGroup = el;
          }}
          style={{ transformOrigin: '400px 180px' }}
        >
          {/* Mid crown layered spikes */}
          <path
            d="M316 198 L322 132 L352 152 L378 106 L402 150 L426 104 L452 152 L478 134 L484 198 Q400 170 316 198 Z"
            fill={hairMid}
            stroke="#09090B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Front forehead bangs */}
          <path
            d="M322 212 L338 168 L356 208 L378 162 L400 212 L422 162 L444 208 L462 168 L478 212 L462 156 L400 144 L338 156 Z"
            fill={hairColor}
            stroke="#09090B"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Floating Mage Tower crystal / Return by Death particle */}
      <g
        ref={(el) => {
          rigRefs.current.accessoryGroup = el;
        }}
        style={{ transformOrigin: '400px 260px' }}
      >
        {isS4 ? (
          <>
            <polygon points="282,215 292,198 302,215 292,232" fill="#38BDF8" opacity="0.85" />
            <polygon points="508,235 516,220 524,235 516,250" fill="#F59E0B" opacity="0.85" />
          </>
        ) : (
          <>
            <circle cx="290" cy="215" r="5" fill="#A855F7" opacity="0.8" />
            <circle cx="515" cy="235" r="4" fill="#A855F7" opacity="0.7" />
          </>
        )}
      </g>
    </g>
  );
};
