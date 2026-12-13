export type CharacterId =
  | 'subaru'
  | 'naruto'
  | 'luffy'
  | 'goku'
  | 'gojo'
  | 'sukuna'
  | 'light'
  | 'l'
  | 'eren'
  | 'ichigo';

export type SeriesGroup = 'all' | 'shonen' | 'jjk-aot' | 'isekai-mystery';

export type MotionStyle = 'nod' | 'sway' | 'snap';

export interface FormDef {
  id: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  accentColor: string;
  secondaryColor: string;
  bgThemeId: string;
  sceneLabel: string;
  defaultBpm?: number;
}

export interface CharacterDef {
  id: CharacterId;
  name: string;
  series: string;
  group: Exclude<SeriesGroup, 'all'>;
  accentColor: string;
  forms: FormDef[];
}

export interface HeadbopRefs {
  torsoGroup: SVGGElement | null;
  headGroup: SVGGElement | null;
  hairBackGroup: SVGGElement | null;
  hairFrontGroup: SVGGElement | null;
  accessoryGroup: SVGGElement | null;
  eyesGroup: SVGGElement | null;
  auraGroup: SVGGElement | null;
  shadowEllipse: SVGEllipseElement | null;
  bgPulseGroup: SVGGElement | null;
  bgParticlesGroup: SVGGElement | null;
}
