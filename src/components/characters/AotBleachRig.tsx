import React from 'react';
import { HeadbopRefs } from '../../types/presenter';

interface RigProps {
  characterId: 'eren' | 'ichigo';
  formId: string;
  rigRefs: React.MutableRefObject<HeadbopRefs>;
}

export const AotBleachRig: React.FC<RigProps> = ({ characterId, formId, rigRefs }) => {
  if (characterId === 'eren') {
    const isFinal = formId === 'final';

    return (
      <g>
        {/* Paths Light / Scout Aura */}
        <g
          ref={(el) => {
            rigRefs.current.auraGroup = el;
          }}
          style={{ transformOrigin: '400px 280px' }}
        >
          <circle cx="400" cy="270" r="145" fill={isFinal ? '#38BDF8' : '#10B981'} opacity="0.12" />
        </g>

        {/* Torso */}
        <g
          ref={(el) => {
            rigRefs.current.torsoGroup = el;
          }}
          style={{ transformOrigin: '400px 440px' }}
        >
          {isFinal ? (
            /* Final Season Black High-Collar Coat over Black Hoodie/Shirt */
            <>
              <path d="M272 468 L300 350 Q350 332 400 332 Q450 332 500 350 L528 468 Z" fill="#111827" stroke="#09090B" strokeWidth="3.5" />
              <path d="M358 336 L400 442 L442 336 Z" fill="#1F2937" stroke="#09090B" strokeWidth="2.5" />
              <path d="M326 340 L368 425 L344 435 L306 365 Z" fill="#09090B" stroke="#09090B" strokeWidth="2.5" />
              <path d="M474 340 L432 425 L456 435 L494 365 Z" fill="#09090B" stroke="#09090B" strokeWidth="2.5" />
            </>
          ) : (
            /* Season 1 Survey Corps Tan Jacket & Green Cloak */
            <>
              <path d="M272 468 L300 350 Q350 332 400 332 Q450 332 500 350 L528 468 Z" fill="#926C4A" stroke="#09090B" strokeWidth="3.5" />
              <path d="M358 338 L400 430 L442 338 Z" fill="#F8FAFC" stroke="#09090B" strokeWidth="2.5" />
              {/* Green Scout Cloak over shoulders */}
              <path d="M270 468 L296 344 Q338 332 364 344 L344 468 Z" fill="#15803D" stroke="#09090B" strokeWidth="3" />
              <path d="M530 468 L504 344 Q462 332 436 344 L456 468 Z" fill="#15803D" stroke="#09090B" strokeWidth="3" />
              {/* Wings of Freedom pin */}
              <circle cx="332" cy="400" r="10" fill="#E2E8F0" stroke="#09090B" strokeWidth="2" />
            </>
          )}
          <path d="M378 302 L378 340 Q400 350 422 340 L422 302 Z" fill="#F6D5C0" stroke="#09090B" strokeWidth="3" />
        </g>

        {/* Head Group */}
        <g
          ref={(el) => {
            rigRefs.current.headGroup = el;
          }}
          style={{ transformOrigin: '400px 315px' }}
        >
          {/* Back Hair & Man-Bun (Final Season) */}
          <g
            ref={(el) => {
              rigRefs.current.hairBackGroup = el;
            }}
            style={{ transformOrigin: '400px 215px' }}
          >
            {isFinal ? (
              <>
                <circle cx="400" cy="116" r="24" fill="#3F2414" stroke="#09090B" strokeWidth="3.5" />
                <path
                  d="M308 242 Q312 135 400 130 Q488 135 492 242 L482 328 L458 292 L342 292 L318 328 Z"
                  fill="#4A2C18"
                  stroke="#09090B"
                  strokeWidth="3.5"
                />
              </>
            ) : (
              <path
                d="M304 228 L298 154 L338 134 L364 92 L400 114 L436 92 L462 134 L502 154 L496 228 L474 260 L326 260 Z"
                fill="#5C3822"
                stroke="#09090B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            )}
          </g>

          {/* Ears */}
          <path d="M324 232 Q308 232 311 258 Q314 274 328 270 Z" fill="#F6D5C0" stroke="#09090B" strokeWidth="3" />
          <path d="M476 232 Q492 232 489 258 Q486 274 472 270 Z" fill="#F6D5C0" stroke="#09090B" strokeWidth="3" />

          {/* Face */}
          <path
            d="M328 202 Q328 150 400 150 Q472 150 472 202 L468 258 Q458 298 400 315 Q342 298 332 258 Z"
            fill="#F9DFCE"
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
            {isFinal && (
              /* Titan shifter subtle cheek marks */
              <>
                <path d="M346 254 L340 272 M354 256 L350 274" stroke="#B91C1C" strokeWidth="2.5" opacity="0.55" />
                <path d="M454 254 L460 272 M446 256 L450 274" stroke="#B91C1C" strokeWidth="2.5" opacity="0.55" />
              </>
            )}
            <path d="M342 232 Q362 224 380 232 L378 248 Q360 254 344 247 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
            <circle cx="362" cy="239" r="8" fill={isFinal ? '#64748B' : '#10B981'} />
            <circle cx="362" cy="239" r="3.5" fill="#09090B" />

            <path d="M458 232 Q438 224 420 232 L422 247 Q440 254 456 247 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
            <circle cx="438" cy="239" r="8" fill={isFinal ? '#64748B' : '#10B981'} />
            <circle cx="438" cy="239" r="3.5" fill="#09090B" />

            <path d="M338 220 L384 226" stroke="#3F2414" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M462 220 L416 226" stroke="#3F2414" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          {/* Nose & Determined Expression */}
          <path d="M398 250 L395 264 L403 266" fill="none" stroke="#B97A57" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d={isFinal ? 'M382 286 L418 286' : 'M380 286 Q400 280 420 286'}
            fill="none"
            stroke="#09090B"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Layer 2: Solid Scalp Hair Cap */}
          <path
            d="M322 204 Q324 134 400 128 Q476 134 478 204 L466 178 Q400 166 334 178 Z"
            fill={isFinal ? '#4A2C18' : '#5C3822'}
            stroke="#09090B"
            strokeWidth="2.8"
          />

          {/* Layer 3: Mid-Crown Spikes + Front Hair */}
          <g
            ref={(el) => {
              rigRefs.current.hairFrontGroup = el;
            }}
            style={{ transformOrigin: '400px 180px' }}
          >
            {isFinal ? (
              /* Iconic Final Season parted middle strands framing face */
              <>
                <path
                  d="M320 198 Q324 132 400 128 Q476 132 480 198 L452 175 L400 165 L348 175 Z"
                  fill="#4A2C18"
                  stroke="#09090B"
                  strokeWidth="3.2"
                />
                <path d="M342 172 Q328 232 338 286 Q350 240 356 182 Z" fill="#4A2C18" stroke="#09090B" strokeWidth="2.5" />
                <path d="M458 172 Q472 232 462 286 Q450 240 444 182 Z" fill="#4A2C18" stroke="#09090B" strokeWidth="2.5" />
              </>
            ) : (
              <>
                <path
                  d="M314 198 L324 136 L354 156 L378 112 L400 152 L422 112 L446 156 L476 136 L486 198 Q400 172 314 198 Z"
                  fill="#5C3822"
                  stroke="#09090B"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M320 212 L336 162 L354 194 L378 152 L400 196 L422 152 L446 194 L464 162 L480 212 L462 182 L446 216 L422 172 L400 218 L378 172 L354 216 L338 182 Z"
                  fill="#5C3822"
                  stroke="#09090B"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
              </>
            )}
          </g>
        </g>
      </g>
    );
  }

  // Ichigo Kurosaki (Shikai, Bankai, Final Form Mugetsu)
  const isBankai = formId === 'bankai';
  const isMugetsu = formId === 'final';
  const ichigoHair = isMugetsu ? '#09090B' : '#F97316';
  const ichigoEyes = isMugetsu ? '#DC2626' : '#B45309';

  return (
    <g>
      {/* Reiatsu Aura */}
      <g
        ref={(el) => {
          rigRefs.current.auraGroup = el;
        }}
        style={{ transformOrigin: '400px 280px' }}
      >
        <path
          d="M245 460 Q220 315 280 180 Q340 90 400 80 Q460 90 520 180 Q580 315 555 460 Z"
          fill={isMugetsu ? '#7C3AED' : isBankai ? '#EF4444' : '#38BDF8'}
          opacity="0.2"
        />
      </g>

      {/* Zangetsu Cleaver behind back in Shikai */}
      <g
        ref={(el) => {
          rigRefs.current.accessoryGroup = el;
        }}
        style={{ transformOrigin: '400px 300px' }}
      >
        {formId === 'shikai' && (
          <path
            d="M465 375 L560 115 L605 135 L525 385 Z"
            fill="#18181B"
            stroke="#CBD5E1"
            strokeWidth="3.5"
          />
        )}
      </g>

      {/* Torso */}
      <g
        ref={(el) => {
          rigRefs.current.torsoGroup = el;
        }}
        style={{ transformOrigin: '400px 440px' }}
      >
        {isMugetsu ? (
          /* Mugetsu: Grey-blue torso bandages & black spirit flames */
          <>
            <path d="M276 468 L302 350 Q350 332 400 332 Q450 332 498 350 L524 468 Z" fill="#64748B" stroke="#09090B" strokeWidth="3.5" />
            <path d="M300 375 L500 398 M290 422 L510 405 M282 455 L518 442" stroke="#334155" strokeWidth="4" />
          </>
        ) : isBankai ? (
          /* Tensa Zangetsu Long Black Coat with Red Lining */
          <>
            <path d="M272 468 L300 350 Q350 332 400 332 Q450 332 500 350 L528 468 Z" fill="#18181B" stroke="#09090B" strokeWidth="3.5" />
            <path d="M352 332 L400 442 L448 332" fill="none" stroke="#DC2626" strokeWidth="6" />
            <path d="M352 315 L368 356 L400 366 L432 356 L448 315 Z" fill="#18181B" stroke="#09090B" strokeWidth="3" />
          </>
        ) : (
          /* Shikai Shinigami Shihakusho & Wide Red Strap */
          <>
            <path d="M272 468 L300 350 Q350 332 400 332 Q450 332 500 350 L528 468 Z" fill="#18181B" stroke="#09090B" strokeWidth="3.5" />
            <path d="M342 338 L400 425 L458 338" fill="none" stroke="#F8FAFC" strokeWidth="10" />
            <path d="M294 375 L495 468 L522 468 L314 352 Z" fill="#B91C1C" stroke="#09090B" strokeWidth="3" />
          </>
        )}
        <path d="M378 302 L378 340 Q400 350 422 340 L422 302 Z" fill="#FBE6D9" stroke="#09090B" strokeWidth="3" />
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
          {isMugetsu ? (
            /* Mugetsu waist-length flowing black hair */
            <path
              d="M275 465 L292 245 Q300 132 400 125 Q500 132 508 245 L525 465 L482 440 L465 268 L335 268 L318 440 Z"
              fill="#09090B"
              stroke="#000000"
              strokeWidth="3.5"
            />
          ) : (
            <path
              d="M294 222 L280 148 L328 128 L356 66 L402 104 L444 64 L476 128 L520 148 L506 222 L474 248 L326 248 Z"
              fill={ichigoHair}
              stroke="#09090B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          )}
        </g>

        {/* Ears */}
        <path d="M324 232 Q308 232 311 258 Q314 274 328 270 Z" fill="#FBE6D9" stroke="#09090B" strokeWidth="3" />
        <path d="M476 232 Q492 232 489 258 Q486 274 472 270 Z" fill="#FBE6D9" stroke="#09090B" strokeWidth="3" />

        {/* Face */}
        <path
          d="M328 202 Q328 150 400 150 Q472 150 472 202 L468 258 Q458 298 400 315 Q342 298 332 258 Z"
          fill="#FDEEE4"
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
          <path d="M342 232 L382 236 L378 249 Q360 254 344 247 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle cx="362" cy="240" r="8" fill={ichigoEyes} />
          <circle cx="362" cy="240" r="3.5" fill="#09090B" />

          <path d="M458 232 L418 236 L422 249 Q440 254 456 247 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle cx="438" cy="240" r="8" fill={ichigoEyes} />
          <circle cx="438" cy="240" r="3.5" fill="#09090B" />

          <path d="M338 220 L384 227" stroke={ichigoHair} strokeWidth="4" strokeLinecap="round" />
          <path d="M462 220 L416 227" stroke={ichigoHair} strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Nose & Mouth OR Mugetsu Face Bandages */}
        {isMugetsu ? (
          <path
            d="M326 254 Q400 264 474 254 L466 292 Q400 322 334 292 Z"
            fill="#64748B"
            stroke="#09090B"
            strokeWidth="3"
          />
        ) : (
          <>
            <path d="M399 250 L396 264 L403 266" fill="none" stroke="#C4A495" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M380 286 L420 284" fill="none" stroke="#09090B" strokeWidth="3" strokeLinecap="round" />
          </>
        )}

        {/* Layer 2: Solid Scalp Hair Cap */}
        <path
          d="M322 206 Q324 132 400 126 Q476 132 478 206 L466 182 Q400 170 334 182 Z"
          fill={ichigoHair}
          stroke="#09090B"
          strokeWidth="2.8"
        />

        {/* Layer 3: Mid-Crown Spikes + Front Spiky Hair */}
        <g
          ref={(el) => {
            rigRefs.current.hairFrontGroup = el;
          }}
          style={{ transformOrigin: '400px 175px' }}
        >
          <path
            d="M314 198 L324 128 L354 152 L380 100 L402 146 L424 100 L448 152 L476 128 L486 198 Q400 166 314 198 Z"
            fill={ichigoHair}
            stroke="#09090B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M318 214 L334 156 L356 206 L380 144 L402 204 L424 144 L446 206 L466 156 L482 214 L462 152 L400 138 L338 152 Z"
            fill={ichigoHair}
            stroke="#09090B"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
};
