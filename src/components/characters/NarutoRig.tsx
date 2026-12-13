import React from 'react';
import { HeadbopRefs } from '../../types/presenter';

interface RigProps {
  formId: string;
  rigRefs: React.MutableRefObject<HeadbopRefs>;
}

export const NarutoRig: React.FC<RigProps> = ({ formId, rigRefs }) => {
  const isKcm = formId === 'kcm';
  const isSixPaths = formId === 'six-paths';
  const isBaryon = formId === 'baryon';
  const isSage = formId === 'sage';
  const isOneTail = formId === 'one-tail';
  const isPart1 = formId === 'base';

  const skinColor = isKcm ? '#FDE047' : '#FBD6BE';
  const hairColor = isKcm || isSixPaths ? '#FEF08A' : isBaryon ? '#FB923C' : '#FACC15';
  const auraColor = isBaryon
    ? '#F43F5E'
    : isSixPaths
    ? '#FDE047'
    : isKcm
    ? '#FB923C'
    : isOneTail
    ? '#DC2626'
    : isSage
    ? '#F59E0B'
    : 'transparent';

  return (
    <g>
      {/* Chakra / Fox Aura */}
      <g
        ref={(el) => {
          rigRefs.current.auraGroup = el;
        }}
        style={{ transformOrigin: '400px 290px' }}
      >
        {auraColor !== 'transparent' && (
          <>
            <path
              d="M250 450 Q220 310 285 180 Q330 100 400 95 Q470 100 515 180 Q580 310 550 450 Z"
              fill={auraColor}
              opacity={isBaryon ? 0.34 : 0.25}
            />
            {(isOneTail || isBaryon) && (
              <>
                <path d="M275 385 Q215 315 245 215 Q265 295 300 355 Z" fill="#EF4444" opacity="0.65" />
                <path d="M525 385 Q585 315 555 215 Q535 295 500 355 Z" fill="#EF4444" opacity="0.65" />
              </>
            )}
            {isBaryon && (
              <>
                <path d="M245 450 Q195 360 225 250" stroke="#F43F5E" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.7" />
                <path d="M555 450 Q605 360 575 250" stroke="#F43F5E" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.7" />
              </>
            )}
          </>
        )}
      </g>

      {/* Truth-Seeking Orbs for Six Paths */}
      <g
        ref={(el) => {
          rigRefs.current.accessoryGroup = el;
        }}
        style={{ transformOrigin: '400px 270px' }}
      >
        {isSixPaths && (
          <g fill="#09090B" stroke="#FDE047" strokeWidth="2">
            <circle cx="255" cy="240" r="15" />
            <circle cx="285" cy="155" r="15" />
            <circle cx="400" cy="108" r="15" />
            <circle cx="515" cy="155" r="15" />
            <circle cx="545" cy="240" r="15" />
          </g>
        )}
        {isSage && (
          /* Giant Summoning Scroll behind back */
          <g transform="translate(490, 290) rotate(22)">
            <rect x="-24" y="-75" width="48" height="150" rx="14" fill="#991B1B" stroke="#09090B" strokeWidth="3.5" />
            <rect x="-28" y="-82" width="56" height="16" rx="5" fill="#FDE68A" stroke="#09090B" strokeWidth="2.5" />
            <rect x="-28" y="66" width="56" height="16" rx="5" fill="#FDE68A" stroke="#09090B" strokeWidth="2.5" />
          </g>
        )}
      </g>

      {/* Torso */}
      <g
        ref={(el) => {
          rigRefs.current.torsoGroup = el;
        }}
        style={{ transformOrigin: '400px 440px' }}
      >
        {isBaryon ? (
          <>
            <path d="M275 468 L302 350 Q350 330 400 330 Q450 330 498 350 L525 468 Z" fill="#18181B" stroke="#09090B" strokeWidth="3.5" />
            <path d="M275 468 L300 350 L360 342 L372 468 Z" fill="#EA580C" stroke="#09090B" strokeWidth="3" />
            <path d="M525 468 L500 350 L440 342 L428 468 Z" fill="#EA580C" stroke="#09090B" strokeWidth="3" />
            <circle cx="400" cy="390" r="14" fill="#F43F5E" />
          </>
        ) : isSixPaths ? (
          <>
            <path d="M275 468 L302 350 Q350 330 400 330 Q450 330 498 350 L525 468 Z" fill="#FACC15" stroke="#09090B" strokeWidth="3.5" />
            <path d="M352 338 L448 338 L434 468 L366 468 Z" fill="#18181B" stroke="#09090B" strokeWidth="3" />
            {/* Six Magatama necklace */}
            <g fill="#09090B">
              <circle cx="370" cy="356" r="5" />
              <circle cx="384" cy="364" r="5" />
              <circle cx="400" cy="367" r="5" />
              <circle cx="416" cy="364" r="5" />
              <circle cx="430" cy="356" r="5" />
            </g>
          </>
        ) : isKcm ? (
          <>
            <path d="M275 468 L302 350 Q350 330 400 330 Q450 330 498 350 L525 468 Z" fill="#FDE047" stroke="#EA580C" strokeWidth="3.5" />
            <path d="M354 338 L446 338 L430 468 L370 468 Z" fill="#18181B" stroke="#EA580C" strokeWidth="2.5" />
            <circle cx="400" cy="395" r="16" fill="none" stroke="#18181B" strokeWidth="3" />
            <circle cx="372" cy="358" r="5" fill="#18181B" />
            <circle cx="400" cy="364" r="5" fill="#18181B" />
            <circle cx="428" cy="358" r="5" fill="#18181B" />
          </>
        ) : isSage ? (
          <>
            {/* Crimson Sage Haori Cloak over Shippuden suit */}
            <path d="M272 468 L298 348 Q350 330 400 330 Q450 330 502 348 L528 468 Z" fill="#B91C1C" stroke="#09090B" strokeWidth="3.5" />
            <path d="M360 338 L440 338 L428 468 L372 468 Z" fill="#18181B" stroke="#09090B" strokeWidth="3" />
            <line x1="400" y1="340" x2="400" y2="468" stroke="#F97316" strokeWidth="4" />
          </>
        ) : (
          <>
            {/* Part 1 (Orange & Blue) or Shippuden (Orange & Black) */}
            <path d="M275 468 L302 350 Q350 332 400 332 Q450 332 498 350 L525 468 Z" fill="#F97316" stroke="#09090B" strokeWidth="3.5" />
            <path
              d="M302 350 Q345 335 375 336 L360 375 L292 385 Z"
              fill={isPart1 ? '#2563EB' : '#18181B'}
              stroke="#09090B"
              strokeWidth="2.5"
            />
            <path
              d="M498 350 Q455 335 425 336 L440 375 L508 385 Z"
              fill={isPart1 ? '#2563EB' : '#18181B'}
              stroke="#09090B"
              strokeWidth="2.5"
            />
            <path
              d="M352 325 L400 340 L448 325 L442 362 L400 378 L358 362 Z"
              fill="#F8FAFC"
              stroke="#09090B"
              strokeWidth="3"
            />
            <line x1="400" y1="342" x2="400" y2="468" stroke="#F8FAFC" strokeWidth="3.5" />
          </>
        )}
        {/* Neck */}
        <path d="M378 302 L378 342 Q400 352 422 342 L422 302 Z" fill={skinColor} stroke="#09090B" strokeWidth="3" />
      </g>

      {/* Head Group */}
      <g
        ref={(el) => {
          rigRefs.current.headGroup = el;
        }}
        style={{ transformOrigin: '400px 315px' }}
      >
        {/* Back Spiky Hair */}
        <g
          ref={(el) => {
            rigRefs.current.hairBackGroup = el;
          }}
          style={{ transformOrigin: '400px 215px' }}
        >
          <path
            d="M294 222 L272 162 L314 148 L296 92 L352 122 L374 62 L402 108 L428 60 L452 122 L506 92 L488 148 L528 162 L506 222 L476 245 L324 245 Z"
            fill={hairColor}
            stroke="#09090B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {isBaryon && (
            <>
              <path d="M312 135 L270 60 L352 114 Z" fill="#FB923C" stroke="#09090B" strokeWidth="3" />
              <path d="M488 135 L530 60 L448 114 Z" fill="#FB923C" stroke="#09090B" strokeWidth="3" />
            </>
          )}
        </g>

        {/* Ears */}
        <path d="M322 232 Q306 232 309 258 Q312 274 328 270 Z" fill={skinColor} stroke="#09090B" strokeWidth="3" />
        <path d="M478 232 Q494 232 491 258 Q488 274 472 270 Z" fill={skinColor} stroke="#09090B" strokeWidth="3" />

        {/* Face */}
        <path
          d="M326 200 Q326 150 400 150 Q474 150 474 200 L470 255 Q460 298 400 315 Q340 298 330 255 Z"
          fill={skinColor}
          stroke="#09090B"
          strokeWidth="3.5"
        />

        {/* Whisker Marks */}
        <g stroke="#09090B" strokeWidth={isOneTail || isKcm || isBaryon ? '4' : '2.5'} strokeLinecap="round">
          <line x1="336" y1="258" x2="358" y2="262" />
          <line x1="335" y1="268" x2="358" y2="270" />
          <line x1="338" y1="278" x2="360" y2="278" />
          <line x1="464" y1="258" x2="442" y2="262" />
          <line x1="465" y1="268" x2="442" y2="270" />
          <line x1="462" y1="278" x2="440" y2="278" />
        </g>

        {/* Eyes */}
        <g
          ref={(el) => {
            rigRefs.current.eyesGroup = el;
          }}
          style={{ transformOrigin: '400px 236px' }}
        >
          {/* Sage / Six Paths Eye Pigmentation */}
          {(isSage || isSixPaths) && (
            <>
              <path d="M336 234 Q358 220 382 232 L380 248 Q358 254 338 245 Z" fill="#DC2626" opacity="0.72" />
              <path d="M464 234 Q442 220 418 232 L420 248 Q442 254 462 245 Z" fill="#DC2626" opacity="0.72" />
            </>
          )}
          {isBaryon && (
            <>
              <path d="M336 228 L382 235 L378 254 L338 250 Z" fill="#18181B" opacity="0.85" />
              <path d="M464 228 L418 235 L422 254 L462 250 Z" fill="#18181B" opacity="0.85" />
            </>
          )}

          {/* Left Eye */}
          <path d="M342 232 Q362 222 380 232 L378 250 Q360 256 344 248 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle
            cx="362"
            cy="239"
            r="9"
            fill={isOneTail || isBaryon ? '#DC2626' : isSage || isSixPaths ? '#F59E0B' : '#0EA5E9'}
          />
          {isSixPaths ? (
            <path d="M354 239 H370 M362 231 V247" stroke="#09090B" strokeWidth="2.5" />
          ) : isSage ? (
            <rect x="355" y="236.5" width="14" height="5" rx="2" fill="#09090B" />
          ) : isOneTail || isBaryon ? (
            <ellipse cx="362" cy="239" rx="2.5" ry="7" fill="#09090B" />
          ) : (
            <circle cx="362" cy="239" r="4" fill="#09090B" />
          )}

          {/* Right Eye */}
          <path d="M458 232 Q438 222 420 232 L422 250 Q440 256 456 248 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle
            cx="438"
            cy="239"
            r="9"
            fill={isOneTail || isBaryon ? '#DC2626' : isSage || isSixPaths ? '#F59E0B' : '#0EA5E9'}
          />
          {isSixPaths ? (
            <path d="M430 239 H446 M438 231 V247" stroke="#09090B" strokeWidth="2.5" />
          ) : isSage ? (
            <rect x="431" y="236.5" width="14" height="5" rx="2" fill="#09090B" />
          ) : isOneTail || isBaryon ? (
            <ellipse cx="438" cy="239" rx="2.5" ry="7" fill="#09090B" />
          ) : (
            <circle cx="438" cy="239" r="4" fill="#09090B" />
          )}

          <path d="M338 218 L384 225" stroke="#09090B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M462 218 L416 225" stroke="#09090B" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Nose & Mouth */}
        <path d="M398 250 L396 264 L404 266" fill="none" stroke="#B97A57" strokeWidth="2.5" strokeLinecap="round" />
        <path
          d={isOneTail || isBaryon ? 'M375 288 Q400 278 425 288' : 'M374 282 Q400 302 426 282'}
          fill="none"
          stroke="#09090B"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Konoha Forehead Protector & Spiky Bangs */}
        <g
          ref={(el) => {
            rigRefs.current.hairFrontGroup = el;
          }}
          style={{ transformOrigin: '400px 180px' }}
        >
          {/* Solid Scalp Hair Cap behind headband */}
          <path
            d="M322 190 Q326 128 400 124 Q474 128 478 190 Z"
            fill={hairColor}
            stroke="#09090B"
            strokeWidth="2.8"
          />
          {/* Headband cloth */}
          <rect
            x="324"
            y="175"
            width="152"
            height="30"
            rx="6"
            fill={isPart1 ? '#1E3A8A' : isKcm || isSixPaths ? '#F59E0B' : '#18181B'}
            stroke="#09090B"
            strokeWidth="3"
          />
          {/* Metal Plate */}
          <rect x="358" y="177" width="84" height="26" rx="4" fill="#CBD5E1" stroke="#09090B" strokeWidth="2.5" />
          {/* Leaf Spiral Emblem */}
          <path
            d="M405 190 Q405 182 397 184 Q392 188 398 194 Q406 196 408 188 L412 195"
            fill="none"
            stroke="#09090B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Front spiky hair peeking boldly over headband */}
          <path
            d="M322 180 L332 122 L360 166 L384 96 L402 162 L422 96 L444 166 L470 122 L478 180 Z"
            fill={hairColor}
            stroke="#09090B"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
};
