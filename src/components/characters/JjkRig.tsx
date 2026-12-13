import React from 'react';
import { HeadbopRefs } from '../../types/presenter';

interface RigProps {
  characterId: 'gojo' | 'sukuna';
  formId: string;
  rigRefs: React.MutableRefObject<HeadbopRefs>;
}

export const JjkRig: React.FC<RigProps> = ({ characterId, formId, rigRefs }) => {
  if (characterId === 'gojo') {
    const isTeen = formId === 'teen';
    const isShibuya = formId === 'shibuya';
    const isShinjuku = formId === 'fighting-sukuna';

    return (
      <g>
        {/* Limitless / Hollow Purple Aura */}
        <g
          ref={(el) => {
            rigRefs.current.auraGroup = el;
          }}
          style={{ transformOrigin: '400px 280px' }}
        >
          <circle
            cx="400"
            cy="265"
            r="150"
            fill={isShinjuku ? '#A855F7' : '#38BDF8'}
            opacity="0.14"
          />
          {isShinjuku && (
            <>
              <circle cx="245" cy="240" r="24" fill="#0EA5E9" opacity="0.65" />
              <circle cx="555" cy="240" r="24" fill="#EF4444" opacity="0.65" />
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
          {isShinjuku ? (
            /* Toji-style black compression shirt & white obi */
            <>
              <path
                d="M276 468 L302 350 Q350 332 400 332 Q450 332 498 350 L524 468 Z"
                fill="#18181B"
                stroke="#09090B"
                strokeWidth="3.5"
              />
              <path d="M350 342 L380 410 M450 342 L420 410" stroke="#27272A" strokeWidth="3" />
              <rect x="315" y="446" width="170" height="22" rx="4" fill="#F8FAFC" stroke="#09090B" strokeWidth="3" />
            </>
          ) : (
            /* Dark Navy Jujutsu High Uniform with Gold Button */
            <>
              <path
                d="M275 468 L304 352 Q350 332 400 332 Q450 332 496 352 L525 468 Z"
                fill="#111827"
                stroke="#09090B"
                strokeWidth="3.5"
              />
              {/* High Jujutsu collar */}
              <path d="M356 320 L444 320 L440 365 L360 365 Z" fill="#111827" stroke="#09090B" strokeWidth="3" />
              <circle cx="418" cy="348" r="6" fill="#F59E0B" stroke="#09090B" strokeWidth="1.5" />
            </>
          )}
          <path d="M378 302 L378 338 Q400 348 422 338 L422 302 Z" fill="#FBE6D9" stroke="#09090B" strokeWidth="3" />
        </g>

        {/* Head Group */}
        <g
          ref={(el) => {
            rigRefs.current.headGroup = el;
          }}
          style={{ transformOrigin: '400px 315px' }}
        >
          {/* Back White Hair */}
          <g
            ref={(el) => {
              rigRefs.current.hairBackGroup = el;
            }}
            style={{ transformOrigin: '400px 215px' }}
          >
            <path
              d={
                isShibuya
                  ? 'M302 218 L292 140 L342 122 L365 76 L400 102 L435 76 L458 122 L508 140 L498 218 L474 244 L326 244 Z'
                  : isShinjuku
                  ? 'M304 222 L294 142 L338 120 L364 78 L400 104 L436 78 L462 120 L506 142 L496 222 L474 248 L326 248 Z'
                  : 'M308 228 L300 156 L338 134 L366 94 L400 116 L434 94 L462 134 L500 156 L492 228 L474 252 L326 252 Z'
              }
              fill="#F8FAFC"
              stroke="#09090B"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </g>

          {/* Ears */}
          <path d="M324 232 Q308 232 311 258 Q314 274 328 270 Z" fill="#FBE6D9" stroke="#09090B" strokeWidth="3" />
          <path d="M476 232 Q492 232 489 258 Q486 274 472 270 Z" fill="#FBE6D9" stroke="#09090B" strokeWidth="3" />

          {/* Face */}
          <path
            d="M328 202 Q328 150 400 150 Q472 150 472 202 L468 256 Q458 298 400 315 Q342 298 332 256 Z"
            fill="#FDEEE4"
            stroke="#09090B"
            strokeWidth="3.5"
          />

          {/* Eyes / Blindfold / Sunglasses */}
          <g
            ref={(el) => {
              rigRefs.current.eyesGroup = el;
            }}
            style={{ transformOrigin: '400px 236px' }}
          >
            {isShibuya ? (
              /* Iconic Black Blindfold */
              <path
                d="M324 214 Q400 222 476 214 L474 256 Q400 264 326 256 Z"
                fill="#09090B"
                stroke="#000000"
                strokeWidth="2.5"
              />
            ) : (
              <>
                {/* Glowing Six Eyes */}
                <path d="M342 232 Q362 224 380 232 L378 250 Q360 256 344 248 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
                <circle cx="362" cy="240" r="9" fill="#38BDF8" />
                <circle cx="362" cy="240" r="4" fill="#E0F2FE" />
                <circle cx="365" cy="236" r="2.2" fill="#FFFFFF" />

                <path d="M458 232 Q438 224 420 232 L422 250 Q440 256 456 248 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
                <circle cx="438" cy="240" r="9" fill="#38BDF8" />
                <circle cx="438" cy="240" r="4" fill="#E0F2FE" />
                <circle cx="441" cy="236" r="2.2" fill="#FFFFFF" />

                <path d="M338 220 L382 225" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M462 220 L418 225" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />

                {/* Round dark sunglasses for Teen Gojo */}
                {isTeen && (
                  <g>
                    <circle cx="360" cy="242" r="22" fill="#0F172A" fillOpacity="0.82" stroke="#E2E8F0" strokeWidth="3" />
                    <circle cx="440" cy="242" r="22" fill="#0F172A" fillOpacity="0.82" stroke="#E2E8F0" strokeWidth="3" />
                    <line x1="382" y1="240" x2="418" y2="240" stroke="#E2E8F0" strokeWidth="3" />
                  </g>
                )}
              </>
            )}
          </g>

          {/* Nose & Confident Smirk */}
          <path d="M399 252 L396 265 L403 267" fill="none" stroke="#C4A495" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M376 284 Q400 296 426 280" fill="none" stroke="#09090B" strokeWidth="3" strokeLinecap="round" />

          {/* Layer 2: Solid White Scalp Hair Cap */}
          <path
            d="M322 210 Q324 132 400 126 Q476 132 478 210 L466 184 Q400 170 334 184 Z"
            fill="#F8FAFC"
            stroke="#09090B"
            strokeWidth="2.8"
          />

          {/* Layer 3: Mid-Crown Spikes + Front Hair */}
          <g
            ref={(el) => {
              rigRefs.current.hairFrontGroup = el;
            }}
            style={{ transformOrigin: '400px 175px' }}
          >
            {/* Mid crown volume */}
            <path
              d="M314 196 L326 128 L356 154 L382 104 L400 148 L418 104 L444 154 L474 128 L486 196 Q400 164 314 196 Z"
              fill="#F8FAFC"
              stroke="#09090B"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {isShibuya ? (
              <path
                d="M314 205 L330 148 L355 186 L382 134 L402 184 L424 136 L448 186 L472 148 L486 205 L464 166 L336 166 Z"
                fill="#FFFFFF"
                stroke="#09090B"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
            ) : isShinjuku ? (
              <path
                d="M316 212 L334 156 L354 192 L378 142 L400 202 L422 142 L446 192 L466 156 L484 212 L462 174 L444 216 L420 172 L400 220 L380 172 L356 216 L338 174 Z"
                fill="#FFFFFF"
                stroke="#09090B"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M318 214 L336 162 L356 192 L378 148 L400 188 L422 148 L444 192 L464 162 L482 214 L462 182 L444 218 L422 174 L400 218 L378 174 L356 218 L338 182 Z"
                fill="#FFFFFF"
                stroke="#09090B"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
            )}
          </g>
        </g>
      </g>
    );
  }

  // Ryomen Sukuna (Yuji Vessel vs Megumi Vessel)
  const isMegumi = formId === 'megumi';
  const sukunaHair = isMegumi ? '#0F172A' : '#FB7185';
  const sukunaSkin = isMegumi ? '#F5D8C8' : '#F3CBB6';

  return (
    <g>
      {/* Malevolent Shrine Aura */}
      <g
        ref={(el) => {
          rigRefs.current.auraGroup = el;
        }}
        style={{ transformOrigin: '400px 280px' }}
      >
        <circle cx="400" cy="270" r="150" fill="#DC2626" opacity="0.18" />
        {/* Slash marks */}
        <path d="M235 190 L305 245 M565 190 L495 245" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Torso */}
      <g
        ref={(el) => {
          rigRefs.current.torsoGroup = el;
        }}
        style={{ transformOrigin: '400px 440px' }}
      >
        {isMegumi ? (
          /* Megumi Vessel: Dark Traditional Haori Kimono & White Sash */
          <>
            <path d="M272 468 L302 350 Q350 332 400 332 Q450 332 498 350 L528 468 Z" fill="#18181B" stroke="#09090B" strokeWidth="3.5" />
            <path d="M352 336 L400 412 L448 336 L432 330 Q400 345 368 330 Z" fill={sukunaSkin} stroke="#09090B" strokeWidth="3" />
            <path d="M335 338 L400 442 L465 338" fill="none" stroke="#F8FAFC" strokeWidth="10" />
          </>
        ) : (
          /* Yuji Vessel: Open White-Trimmed Jujutsu Kimono & Chest Tattoo Marks */
          <>
            <path d="M274 468 L302 350 Q350 332 400 332 Q450 332 498 350 L526 468 Z" fill="#F8FAFC" stroke="#09090B" strokeWidth="3.5" />
            <path d="M350 336 L400 432 L450 336 Z" fill={sukunaSkin} stroke="#09090B" strokeWidth="3" />
            {/* Collarbone tattoo arcs */}
            <path d="M356 355 Q376 372 390 360 M444 355 Q424 372 410 360" fill="none" stroke="#09090B" strokeWidth="5" strokeLinecap="round" />
          </>
        )}
        <path d="M376 300 L376 340 Q400 350 424 340 L424 300 Z" fill={sukunaSkin} stroke="#09090B" strokeWidth="3" />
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
          <path
            d={
              isMegumi
                ? 'M294 225 L276 154 L318 140 L314 92 L368 118 L400 72 L432 118 L486 92 L482 140 L524 154 L506 225 L476 248 L324 248 Z'
                : 'M302 224 L294 146 L338 124 L364 78 L400 104 L436 78 L462 124 L506 146 L498 224 L474 248 L326 248 Z'
            }
            fill={sukunaHair}
            stroke="#09090B"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Ears */}
        <path d="M324 232 Q308 232 311 258 Q314 274 328 270 Z" fill={sukunaSkin} stroke="#09090B" strokeWidth="3" />
        <path d="M476 232 Q492 232 489 258 Q486 274 472 270 Z" fill={sukunaSkin} stroke="#09090B" strokeWidth="3" />

        {/* Face */}
        <path
          d="M328 202 Q328 150 400 150 Q472 150 472 202 L468 256 Q458 298 400 315 Q342 298 332 256 Z"
          fill={sukunaSkin}
          stroke="#09090B"
          strokeWidth="3.5"
        />

        {/* Sukuna's Iconic Black Tattoo Markings */}
        <g fill="#09090B">
          {/* Forehead bands */}
          <path d="M358 188 Q400 202 442 188 L438 198 Q400 212 362 198 Z" />
          {/* Cheek horizontal bands */}
          <rect x="332" y="256" width="24" height="7" rx="2" />
          <rect x="444" y="256" width="24" height="7" rx="2" />
          {/* Chin triangle */}
          <polygon points="392,300 408,300 400,312" />
        </g>

        {/* Eyes + Extra Lower Slit Eyes */}
        <g
          ref={(el) => {
            rigRefs.current.eyesGroup = el;
          }}
          style={{ transformOrigin: '400px 236px' }}
        >
          <path d="M342 230 L382 236 L378 248 Q360 253 344 246 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle cx="362" cy="239" r="7.5" fill="#DC2626" />
          <circle cx="362" cy="239" r="3" fill="#09090B" />

          <path d="M458 230 L418 236 L422 248 Q440 253 456 246 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.5" />
          <circle cx="438" cy="239" r="7.5" fill="#DC2626" />
          <circle cx="438" cy="239" r="3" fill="#09090B" />

          {/* Lower extra Sukuna eyes */}
          <path d="M348 256 Q362 252 374 257 Q362 263 348 256 Z" fill="#DC2626" stroke="#09090B" strokeWidth="1.8" />
          <path d="M452 256 Q438 252 426 257 Q438 263 452 256 Z" fill="#DC2626" stroke="#09090B" strokeWidth="1.8" />

          <path d="M338 218 L384 226" stroke="#09090B" strokeWidth="4" strokeLinecap="round" />
          <path d="M462 218 L416 226" stroke="#09090B" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Nose & Menacing Grin */}
        <path d="M399 250 L396 264 L403 266" fill="none" stroke="#B97A57" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M372 282 Q400 302 428 282 Q400 288 372 282 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="2.8" />

        {/* Layer 2: Solid Scalp Hair Cap */}
        <path
          d="M322 198 Q326 130 400 124 Q474 130 478 198 L462 172 Q400 160 338 172 Z"
          fill={sukunaHair}
          stroke="#09090B"
          strokeWidth="2.8"
        />

        {/* Layer 3: Mid-Crown Spikes + Front Swept Back Hair */}
        <g
          ref={(el) => {
            rigRefs.current.hairFrontGroup = el;
          }}
          style={{ transformOrigin: '400px 170px' }}
        >
          <path
            d="M314 190 L328 126 L358 148 L382 100 L400 144 L418 100 L442 148 L472 126 L486 190 Q400 158 314 190 Z"
            fill={sukunaHair}
            stroke="#09090B"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M322 195 L340 145 L368 170 L400 132 L432 170 L460 145 L478 195 L452 165 L400 156 L348 165 Z"
            fill={sukunaHair}
            stroke="#09090B"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>
  );
};
