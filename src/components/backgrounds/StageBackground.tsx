import React from 'react';

interface StageBackgroundProps {
  themeId: string;
  accentColor: string;
  secondaryColor: string;
  bgPulseRef: React.RefObject<SVGGElement | null>;
  bgParticlesRef: React.RefObject<SVGGElement | null>;
}

export const StageBackground: React.FC<StageBackgroundProps> = React.memo(
  ({ themeId, accentColor, secondaryColor, bgPulseRef, bgParticlesRef }) => {
    const renderScene = () => {
      switch (themeId) {
        case 'subaru-s1':
          return (
            <>
              <defs>
                <linearGradient id="bg-subaru-s1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#140D26" />
                  <stop offset="55%" stopColor="#2A1747" />
                  <stop offset="100%" stopColor="#0F0B1A" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-subaru-s1)" />
              {/* Crescent moon & night stars */}
              <circle cx="650" cy="105" r="46" fill="#FDE68A" opacity="0.88" />
              <circle cx="668" cy="95" r="40" fill="#180F2E" />
              {/* Distant Lugunica spires */}
              <path
                d="M0 430 L0 320 L55 320 L75 245 L95 320 L170 320 L195 270 L220 320 L290 320 L290 430 Z"
                fill="#18102C"
              />
              <path
                d="M520 430 L520 300 L565 300 L585 215 L605 300 L690 300 L710 250 L735 300 L800 300 L800 430 Z"
                fill="#160E28"
              />
              {/* Cobblestone plaza floor */}
              <rect x="0" y="425" width="800" height="115" fill="#0B0814" />
              <path d="M0 445 H800 M0 475 H800 M0 510 H800" stroke="#2D1D4E" strokeWidth="1.5" opacity="0.5" />
              {/* Streetlamp glow */}
              <rect x="128" y="235" width="7" height="195" fill="#1F1638" />
              <circle cx="131.5" cy="228" r="14" fill="#F59E0B" opacity="0.85" />
              <circle cx="131.5" cy="228" r="52" fill="#F59E0B" opacity="0.14" />
            </>
          );

        case 'subaru-s4':
          return (
            <>
              <defs>
                <linearGradient id="bg-subaru-s4" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#090B1A" />
                  <stop offset="52%" stopColor="#1B1E3D" />
                  <stop offset="100%" stopColor="#2E2218" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-subaru-s4)" />
              {/* Starlight & Pleiades Constellation */}
              <g fill="#FEF08A" opacity="0.85">
                <circle cx="145" cy="85" r="2.5" />
                <circle cx="172" cy="70" r="3.5" />
                <circle cx="198" cy="92" r="2" />
                <circle cx="188" cy="112" r="3" />
                <circle cx="615" cy="80" r="3" />
                <circle cx="650" cy="102" r="2.5" />
                <circle cx="590" cy="116" r="2" />
              </g>
              {/* Massive Ivory-Stone Pleiades Watchtower (Mage Tower) */}
              <path d="M295 450 L330 68 L470 68 L505 450 Z" fill="#1F243B" stroke="#38BDF8" strokeWidth="1.5" strokeOpacity="0.25" />
              <path d="M312 450 L342 82 L372 82 L352 450 Z" fill="#2A304E" opacity="0.7" />
              {/* Glowing Taygeta Library Arch & Monolith Runes */}
              <path d="M356 260 Q400 205 444 260 L444 375 L356 375 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" opacity="0.65" />
              <path d="M342 135 H458 M336 185 H464" stroke="#F59E0B" strokeWidth="2.5" opacity="0.45" />
              <circle cx="400" cy="108" r="14" fill="#38BDF8" opacity="0.55" />
              <circle cx="400" cy="108" r="46" fill="#38BDF8" opacity="0.14" />
              {/* Floating Mage Tower Stones */}
              <polygon points="165,245 190,225 205,258 175,270" fill="#262B47" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
              <polygon points="615,215 645,195 655,228 625,238" fill="#262B47" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
              {/* Augria Desert Sand Dunes */}
              <path d="M0 440 Q180 390 385 430 T800 415 L800 540 L0 540 Z" fill="#3B2A1A" />
              <path d="M0 468 Q250 432 520 462 T800 450 L800 540 L0 540 Z" fill="#261B11" />
              <path d="M0 440 Q180 390 385 430 T800 415" stroke="#F59E0B" strokeWidth="1.5" fill="none" opacity="0.3" />
            </>
          );

        case 'naruto-konoha':
          return (
            <>
              <defs>
                <linearGradient id="bg-konoha" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EA580C" />
                  <stop offset="55%" stopColor="#FB923C" />
                  <stop offset="100%" stopColor="#431407" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-konoha)" />
              <circle cx="400" cy="215" r="105" fill="#FEF08A" opacity="0.35" />
              {/* Hokage Mountain ridge */}
              <path
                d="M0 360 L110 215 L230 230 L345 190 L460 220 L585 185 L710 225 L800 265 L800 440 L0 440 Z"
                fill="#5B210B"
              />
              {/* Village rooftops */}
              <path
                d="M0 450 L0 390 L65 370 L130 395 L205 375 L265 405 L540 395 L615 368 L695 395 L765 375 L800 390 L800 540 L0 540 Z"
                fill="#291007"
              />
              {/* Konoha spiral silhouette */}
              <circle cx="670" cy="110" r="36" fill="none" stroke="#FDE68A" strokeWidth="2" opacity="0.22" />
            </>
          );

        case 'naruto-onetail':
          return (
            <>
              <defs>
                <linearGradient id="bg-onetail" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E1B4B" />
                  <stop offset="55%" stopColor="#450A0A" />
                  <stop offset="100%" stopColor="#09090B" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-onetail)" />
              {/* Valley of the End statues / cliffs */}
              <path d="M0 540 L0 180 L175 215 L210 540 Z" fill="#180914" />
              <path d="M800 540 L800 175 L625 210 L590 540 Z" fill="#180914" />
              {/* Waterfall mist */}
              <rect x="210" y="340" width="380" height="200" fill="#1F2937" opacity="0.35" />
              <path d="M230 350 V520 M310 350 V520 M490 350 V520 M570 350 V520" stroke="#93C5FD" strokeWidth="2" opacity="0.2" />
            </>
          );

        case 'naruto-sage':
          return (
            <>
              <defs>
                <linearGradient id="bg-sage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#143326" />
                  <stop offset="55%" stopColor="#264D35" />
                  <stop offset="100%" stopColor="#0F1E17" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-sage)" />
              <circle cx="400" cy="210" r="115" fill="#FDE047" opacity="0.16" />
              {/* Mount Myoboku spiky stone pillars */}
              <path d="M0 540 L45 200 L125 270 L185 150 L255 320 L315 245 L380 420 L480 390 L555 180 L635 280 L710 155 L800 290 L800 540 Z" fill="#0B1912" />
              <path d="M0 430 Q400 380 800 430 L800 540 L0 540 Z" fill="#08120D" />
            </>
          );

        case 'naruto-kcm':
          return (
            <>
              <defs>
                <linearGradient id="bg-kcm" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#271300" />
                  <stop offset="60%" stopColor="#5C2804" />
                  <stop offset="100%" stopColor="#140A02" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-kcm)" />
              {/* Giant Torii Gate behind */}
              <rect x="200" y="135" width="400" height="24" rx="6" fill="#9A3412" opacity="0.55" />
              <rect x="230" y="185" width="340" height="16" fill="#9A3412" opacity="0.55" />
              <rect x="255" y="150" width="28" height="320" fill="#7C2D12" opacity="0.55" />
              <rect x="517" y="150" width="28" height="320" fill="#7C2D12" opacity="0.55" />
              <rect x="0" y="450" width="800" height="90" fill="#0C0602" opacity="0.85" />
            </>
          );

        case 'naruto-sixpaths':
          return (
            <>
              <defs>
                <linearGradient id="bg-sixpaths" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E1B4B" />
                  <stop offset="55%" stopColor="#4C1D95" />
                  <stop offset="100%" stopColor="#170E2E" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-sixpaths)" />
              {/* God Tree Silhouette */}
              <path d="M0 440 Q180 390 400 420 T800 430 L800 540 L0 540 Z" fill="#0E091E" />
              <path d="M70 540 Q110 340 50 180 M730 540 Q690 340 750 180" stroke="#1E133D" strokeWidth="26" fill="none" />
              <circle cx="400" cy="240" r="145" fill="none" stroke="#FDE047" strokeWidth="1.5" strokeDasharray="8 10" opacity="0.3" />
            </>
          );

        case 'naruto-baryon':
          return (
            <>
              <defs>
                <linearGradient id="bg-baryon" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1F060D" />
                  <stop offset="55%" stopColor="#4C0519" />
                  <stop offset="100%" stopColor="#090205" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-baryon)" />
              <path d="M0 320 Q200 220 400 310 T800 290" stroke="#FB923C" strokeWidth="3" fill="none" opacity="0.25" />
              <path d="M0 360 Q220 270 420 350 T800 330" stroke="#F43F5E" strokeWidth="2.5" fill="none" opacity="0.3" />
              <rect x="0" y="440" width="800" height="100" fill="#0B0205" />
            </>
          );

        case 'luffy-gear1':
          return (
            <>
              <defs>
                <linearGradient id="bg-luffy1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="65%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#0369A1" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-luffy1)" />
              {/* Cumulus clouds */}
              <g fill="#F8FAFC" opacity="0.9">
                <circle cx="130" cy="140" r="45" />
                <circle cx="175" cy="135" r="55" />
                <circle cx="225" cy="148" r="40" />
                <rect x="95" y="145" width="160" height="45" rx="22" />
                <circle cx="610" cy="120" r="40" />
                <circle cx="655" cy="112" r="52" />
                <circle cx="705" cy="126" r="36" />
                <rect x="575" y="122" width="160" height="40" rx="20" />
              </g>
              {/* Grand Line Ocean */}
              <path d="M0 405 Q100 385 200 405 T400 405 T600 405 T800 405 L800 540 L0 540 Z" fill="#0369A1" />
              <path d="M0 435 Q120 415 240 435 T480 435 T720 435 L800 435 L800 540 L0 540 Z" fill="#075985" />
            </>
          );

        case 'luffy-gear5':
          return (
            <>
              <defs>
                <linearGradient id="bg-luffy5" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E1B4B" />
                  <stop offset="55%" stopColor="#3B0764" />
                  <stop offset="100%" stopColor="#0F0720" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-luffy5)" />
              {/* Giant Full Moon behind Luffy */}
              <circle cx="400" cy="220" r="155" fill="#F8FAFC" opacity="0.92" />
              <circle cx="355" cy="175" r="24" fill="#E2E8F0" opacity="0.6" />
              <circle cx="455" cy="255" r="32" fill="#E2E8F0" opacity="0.5" />
              {/* Stylized spiral Nika clouds */}
              <g fill="#31105E" opacity="0.75">
                <circle cx="115" cy="390" r="65" />
                <circle cx="205" cy="410" r="55" />
                <circle cx="605" cy="405" r="60" />
                <circle cx="700" cy="385" r="70" />
              </g>
              {/* Onigashima rooftop floor */}
              <rect x="0" y="435" width="800" height="105" fill="#140A29" />
            </>
          );

        case 'goku-base':
        case 'goku-ssj':
        case 'goku-ssj2':
        case 'goku-ssj3':
          return (
            <>
              <defs>
                <linearGradient id="bg-goku-z" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={themeId === 'goku-base' ? '#0C4A6E' : '#1E1B4B'} />
                  <stop offset="60%" stopColor={themeId === 'goku-base' ? '#0284C7' : '#312E81'} />
                  <stop offset="100%" stopColor={themeId === 'goku-base' ? '#1E293B' : '#1E1B2E'} />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-goku-z)" />
              {/* Dragon Ball mesa plateaus */}
              <path d="M0 430 L65 250 L145 250 L195 430 Z" fill="#1E293B" opacity="0.7" />
              <path d="M610 430 L655 215 L745 215 L790 430 Z" fill="#1E293B" opacity="0.7" />
              <path d="M0 415 L800 415 L800 540 L0 540 Z" fill="#0F172A" />
              {themeId !== 'goku-base' && (
                <circle cx="400" cy="250" r="175" fill="#FACC15" opacity="0.12" />
              )}
            </>
          );

        case 'goku-ssg':
        case 'goku-ssb':
        case 'goku-ssbk':
        case 'goku-uisign':
        case 'goku-mui':
          return (
            <>
              <defs>
                <linearGradient id="bg-goku-super" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#05060D" />
                  <stop
                    offset="55%"
                    stopColor={
                      themeId === 'goku-ssg'
                        ? '#450A0A'
                        : themeId === 'goku-ssbk'
                        ? '#3B0764'
                        : themeId === 'goku-ssb'
                        ? '#082F49'
                        : '#111827'
                    }
                  />
                  <stop offset="100%" stopColor="#090B14" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-goku-super)" />
              {/* Tournament of Power Void Pillar & Arena */}
              <rect x="378" y="0" width="44" height="390" fill={accentColor} opacity="0.12" />
              <ellipse cx="400" cy="450" rx="340" ry="52" fill="#111827" stroke={accentColor} strokeWidth="2" opacity="0.45" />
              <circle cx="400" cy="235" r="165" fill="none" stroke={secondaryColor} strokeWidth="1.5" opacity="0.25" />
            </>
          );

        case 'gojo-teen':
          return (
            <>
              <defs>
                <linearGradient id="bg-gojo-teen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0369A1" />
                  <stop offset="65%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#BAE6FD" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-gojo-teen)" />
              {/* Jujutsu High tiled roof silhouette */}
              <path d="M0 400 L180 350 L360 400 L800 400 L800 540 L0 540 Z" fill="#1E293B" />
              <path d="M480 390 L640 330 L800 380 L800 540 L480 540 Z" fill="#0F172A" />
              <circle cx="640" cy="115" r="45" fill="#FEF9C3" opacity="0.85" />
            </>
          );

        case 'gojo-shibuya':
          return (
            <>
              <defs>
                <linearGradient id="bg-gojo-shibuya" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#09090B" />
                  <stop offset="60%" stopColor="#18181B" />
                  <stop offset="100%" stopColor="#050507" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-gojo-shibuya)" />
              {/* Shibuya Subway B5F pillars & fluorescent lights */}
              <rect x="85" y="60" width="48" height="390" fill="#27272A" />
              <rect x="667" y="60" width="48" height="390" fill="#27272A" />
              <rect x="180" y="38" width="440" height="10" rx="5" fill="#E0E7FF" opacity="0.5" />
              <rect x="0" y="435" width="800" height="105" fill="#111115" />
              {/* Prison Realm cube silhouette */}
              <rect x="615" y="130" width="42" height="42" rx="4" fill="#1E1B4B" stroke="#EF4444" strokeWidth="1.5" opacity="0.7" />
            </>
          );

        case 'gojo-shinjuku':
          return (
            <>
              <defs>
                <linearGradient id="bg-gojo-shinjuku" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E1B4B" />
                  <stop offset="55%" stopColor="#311042" />
                  <stop offset="100%" stopColor="#09090B" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-gojo-shinjuku)" />
              {/* Ruined Shinjuku skyline */}
              <path d="M0 440 L0 210 L80 210 L95 265 L145 265 L145 440 Z" fill="#11111B" />
              <path d="M645 440 L645 190 L720 190 L740 245 L800 245 L800 440 Z" fill="#11111B" />
              {/* Blue & Red Hollow Purple orbs */}
              <circle cx="195" cy="175" r="55" fill="#0EA5E9" opacity="0.28" />
              <circle cx="605" cy="175" r="55" fill="#EF4444" opacity="0.28" />
              <rect x="0" y="435" width="800" height="105" fill="#08080F" />
            </>
          );

        case 'sukuna-yuji':
        case 'sukuna-megumi':
          return (
            <>
              <defs>
                <linearGradient id="bg-sukuna" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#140407" />
                  <stop offset="55%" stopColor="#3B0712" />
                  <stop offset="100%" stopColor="#090204" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-sukuna)" />
              {/* Malevolent Shrine Pagoda Silhouette */}
              <path d="M190 225 Q400 175 610 225 L575 245 Q400 205 225 245 Z" fill="#180408" />
              <path d="M235 280 Q400 240 565 280 L540 300 Q400 268 260 300 Z" fill="#180408" />
              <rect x="295" y="295" width="28" height="150" fill="#180408" />
              <rect x="477" y="295" width="28" height="150" fill="#180408" />
              {/* Megumi Vessel Mahoraga Dharma Wheel */}
              {themeId === 'sukuna-megumi' && (
                <g transform="translate(400, 185)" opacity="0.48">
                  <circle r="95" fill="none" stroke="#F59E0B" strokeWidth="7" />
                  <circle r="22" fill="none" stroke="#F59E0B" strokeWidth="5" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <g key={deg} transform={`rotate(${deg})`}>
                      <line x1="22" y1="0" x2="95" y2="0" stroke="#F59E0B" strokeWidth="5" />
                      <circle cx="105" cy="0" r="8" fill="#F59E0B" />
                    </g>
                  ))}
                </g>
              )}
              {/* Blood reflection floor */}
              <rect x="0" y="435" width="800" height="105" fill="#2A050D" />
              <path d="M120 460 H680 M200 490 H600" stroke="#EF4444" strokeWidth="1.5" opacity="0.3" />
            </>
          );

        case 'light-kira':
          return (
            <>
              <defs>
                <linearGradient id="bg-light" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#09090B" />
                  <stop offset="65%" stopColor="#1C090C" />
                  <stop offset="100%" stopColor="#09090B" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-light)" />
              {/* Crimson Shinigami Moon window */}
              <circle cx="620" cy="145" r="88" fill="#991B1B" opacity="0.45" />
              {/* Warm study desk lamp light cone */}
              <polygon points="150,90 40,460 320,460" fill="#F59E0B" opacity="0.08" />
              <rect x="0" y="445" width="800" height="95" fill="#11090A" />
            </>
          );

        case 'l-detective':
          return (
            <>
              <defs>
                <linearGradient id="bg-l" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0A0F1A" />
                  <stop offset="60%" stopColor="#111C2E" />
                  <stop offset="100%" stopColor="#070B12" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-l)" />
              {/* Monitor bank frames */}
              <rect x="65" y="135" width="135" height="95" rx="4" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" opacity="0.5" />
              <rect x="600" y="135" width="135" height="95" rx="4" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" opacity="0.5" />
              {/* Gothic L crest */}
              <text
                x="400"
                y="265"
                textAnchor="middle"
                fill="#93C5FD"
                fontSize="175"
                fontFamily="Georgia, serif"
                fontWeight="700"
                opacity="0.14"
              >
                L
              </text>
              <rect x="0" y="445" width="800" height="95" fill="#06090F" />
            </>
          );

        case 'eren-s1':
          return (
            <>
              <defs>
                <linearGradient id="bg-eren-s1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7C2D12" />
                  <stop offset="50%" stopColor="#D97706" />
                  <stop offset="100%" stopColor="#271408" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-eren-s1)" />
              {/* Shiganshina 50m Wall */}
              <rect x="0" y="290" width="800" height="250" fill="#291E1A" />
              <path d="M0 290 H800" stroke="#57433A" strokeWidth="4" />
              <path d="M120 290 V540 M280 290 V540 M520 290 V540 M680 290 V540" stroke="#1C1411" strokeWidth="2" opacity="0.6" />
              {/* Green smoke flare */}
              <path d="M140 285 Q160 190 125 110" stroke="#10B981" strokeWidth="12" strokeLinecap="round" fill="none" opacity="0.35" />
            </>
          );

        case 'eren-final':
          return (
            <>
              <defs>
                <linearGradient id="bg-eren-final" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#030712" />
                  <stop offset="60%" stopColor="#0F172A" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-eren-final)" />
              {/* The Paths Coordinate Tree */}
              <path
                d="M400 445 L400 185 M400 220 L270 110 M400 220 L530 110 M400 185 L340 65 M400 185 L460 65 M270 110 L195 70 M530 110 L605 70"
                stroke="#38BDF8"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                opacity="0.45"
              />
              <path
                d="M400 445 L400 185 M400 220 L270 110 M400 220 L530 110"
                stroke="#FDE68A"
                strokeWidth="1.5"
                strokeLinecap="round"
                fill="none"
                opacity="0.6"
              />
              {/* Desert sand dune floor */}
              <path d="M0 445 Q240 420 420 445 T800 435 L800 540 L0 540 Z" fill="#0B1120" />
            </>
          );

        case 'ichigo-shikai':
          return (
            <>
              <defs>
                <linearGradient id="bg-ichigo-shikai" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0F172A" />
                  <stop offset="55%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#090D16" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-ichigo-shikai)" />
              {/* Huge Karakura Crescent Moon */}
              <circle cx="610" cy="145" r="72" fill="#E2E8F0" opacity="0.85" />
              <circle cx="640" cy="130" r="64" fill="#121B2B" />
              {/* Karakura Rooftops */}
              <path d="M0 440 L0 355 L140 355 L175 385 L260 385 L260 440 Z" fill="#0B111E" />
              <path d="M550 440 L550 370 L680 335 L800 370 L800 440 Z" fill="#0B111E" />
              <rect x="0" y="435" width="800" height="105" fill="#070A12" />
            </>
          );

        case 'ichigo-bankai':
          return (
            <>
              <defs>
                <linearGradient id="bg-ichigo-bankai" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#09090B" />
                  <stop offset="55%" stopColor="#27090F" />
                  <stop offset="100%" stopColor="#09090B" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-ichigo-bankai)" />
              {/* Getsuga Tensho crimson-black crescent arcs */}
              <path d="M120 420 Q180 210 300 100" stroke="#EF4444" strokeWidth="6" fill="none" opacity="0.35" />
              <path d="M680 420 Q620 210 500 100" stroke="#EF4444" strokeWidth="6" fill="none" opacity="0.35" />
              <rect x="0" y="435" width="800" height="105" fill="#090507" />
            </>
          );

        case 'ichigo-final':
        default:
          return (
            <>
              <defs>
                <linearGradient id="bg-ichigo-mugetsu" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#030208" />
                  <stop offset="55%" stopColor="#140A24" />
                  <stop offset="100%" stopColor="#020105" />
                </linearGradient>
              </defs>
              <rect width="800" height="540" fill="url(#bg-ichigo-mugetsu)" />
              {/* Dangai Eclipse Ring */}
              <circle cx="400" cy="225" r="140" fill="#000000" stroke="#8B5CF6" strokeWidth="3" opacity="0.55" />
              <rect x="0" y="445" width="800" height="95" fill="#020105" />
            </>
          );
      }
    };

    return (
      <g>
        {renderScene()}

        {/* Beat-reactive pulse rings & backdrop energy */}
        <g
          ref={bgPulseRef}
          style={{ transformOrigin: '400px 265px' }}
        >
          <circle
            cx="400"
            cy="265"
            r="165"
            fill="none"
            stroke={accentColor}
            strokeWidth="2"
            opacity="0.22"
          />
          <circle
            cx="400"
            cy="265"
            r="225"
            fill="none"
            stroke={secondaryColor}
            strokeWidth="1.5"
            strokeDasharray="12 18"
            opacity="0.16"
          />
        </g>

        {/* Beat-reactive ambient vector particles */}
        <g ref={bgParticlesRef} style={{ transformOrigin: '400px 270px' }}>
          <circle cx="145" cy="145" r="3.5" fill={accentColor} opacity="0.65" />
          <circle cx="660" cy="165" r="4" fill={secondaryColor} opacity="0.6" />
          <circle cx="215" cy="310" r="2.5" fill={accentColor} opacity="0.55" />
          <circle cx="595" cy="325" r="3" fill={secondaryColor} opacity="0.55" />
          <circle cx="110" cy="245" r="2" fill="#FFFFFF" opacity="0.45" />
          <circle cx="695" cy="255" r="2.5" fill="#FFFFFF" opacity="0.45" />
          <path d="M180 190 L192 175" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
          <path d="M625 215 L638 198" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        </g>

        {/* Subtle studio vignette */}
        <rect
          width="800"
          height="540"
          fill="none"
          stroke="#000000"
          strokeWidth="28"
          opacity="0.24"
        />
      </g>
    );
  }
);
