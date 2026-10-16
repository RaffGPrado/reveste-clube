import camisaVerdeOliva from '../assets/camisa_verde_oliva.jpg';

// Catálogo de Avatares (Estilo Avataaars Flat Ilustrado - Diversidade Étnica e de Gênero)
// Gerados em SVG puro (Data URI) para garantir expressões exclusivamente sorridentes ou sérias/confiantes,
// sem risco de olhos em "X" ou caretas aleatórias, com carregamento instantâneo e 0 dependência externa.

export interface AvatarOption {
  id: string;
  name: string;
  label: string;
  gender: 'F' | 'M';
  expression: 'sorridente' | 'serio';
  url: string;
}

interface AvatarSpec {
  id: string;
  name: string;
  label: string;
  gender: 'F' | 'M';
  expression: 'sorridente' | 'serio';
  bg: string;
  skin: string;
  skinShadow: string;
  hairColor: string;
  hairStyle:
    | 'afro'
    | 'braids'
    | 'curlyLong'
    | 'wavyLong'
    | 'straightBob'
    | 'longStraight'
    | 'shortFade'
    | 'shortCurly'
    | 'shortWavy'
    | 'shortSidePart'
    | 'shortSpiky'
    | 'mediumSlick';
  shirtColor: string;
  shirtAccent: string;
  glasses?: boolean;
  earrings?: boolean;
  beard?: 'none' | 'stubble' | 'shortBeard';
  blush?: string;
}

function buildAvataaarSvg(spec: AvatarSpec): string {
  const {
    bg,
    skin,
    skinShadow,
    hairColor,
    hairStyle,
    shirtColor,
    shirtAccent,
    expression,
    gender,
    glasses,
    earrings,
    beard = 'none',
    blush,
  } = spec;

  // Back hair layer (rendered behind head/shoulders)
  let hairBack = '';
  if (hairStyle === 'afro') {
    hairBack = `
      <circle cx="100" cy="82" r="56" fill="${hairColor}" />
      <circle cx="58" cy="78" r="28" fill="${hairColor}" />
      <circle cx="142" cy="78" r="28" fill="${hairColor}" />
      <circle cx="75" cy="44" r="26" fill="${hairColor}" />
      <circle cx="125" cy="44" r="26" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'braids') {
    hairBack = `
      <path d="M46 78 C42 115, 44 150, 52 172 C58 172, 64 168, 64 155 L64 85 Z" fill="${hairColor}" />
      <path d="M154 78 C158 115, 156 150, 148 172 C142 172, 136 168, 136 155 L136 85 Z" fill="${hairColor}" />
      <circle cx="100" cy="30" r="22" fill="${hairColor}" />
      <ellipse cx="100" cy="74" rx="50" ry="42" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'curlyLong') {
    hairBack = `
      <circle cx="54" cy="95" r="24" fill="${hairColor}" />
      <circle cx="146" cy="95" r="24" fill="${hairColor}" />
      <circle cx="52" cy="125" r="22" fill="${hairColor}" />
      <circle cx="148" cy="125" r="22" fill="${hairColor}" />
      <circle cx="60" cy="148" r="18" fill="${hairColor}" />
      <circle cx="140" cy="148" r="18" fill="${hairColor}" />
      <ellipse cx="100" cy="75" rx="54" ry="46" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'wavyLong') {
    hairBack = `
      <path d="M48 75 C40 110, 44 150, 56 170 L144 170 C156 150, 160 110, 152 75 C146 42, 126 30, 100 30 C74 30, 54 42, 48 75 Z" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'straightBob') {
    hairBack = `
      <path d="M48 76 C44 105, 48 134, 60 144 L140 144 C152 134, 156 105, 152 76 C148 44, 128 32, 100 32 C72 32, 52 44, 48 76 Z" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'longStraight') {
    hairBack = `
      <path d="M48 72 L44 172 L70 172 L70 90 L130 90 L130 172 L156 172 L152 72 C148 40, 128 28, 100 28 C72 28, 52 40, 48 72 Z" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'mediumSlick') {
    // Volume lateral e na nuca para cabelo masculino médio
    hairBack = `
      <path d="M50 68 C46 92, 48 118, 56 128 L144 128 C152 118, 154 92, 150 68 C148 44, 128 32, 100 32 C72 32, 52 44, 50 68 Z" fill="${hairColor}" />
    `;
  } else {
    // Base craniana traseira para cortes curtos masculinos (fecha 100% qualquer abertura nos cantos da cabeça)
    hairBack = `
      <rect x="54" y="36" width="92" height="60" rx="26" fill="${hairColor}" />
    `;
  }

  // Front hair layer (rendered on top of head with natural sideburns & strands)
  let hairFront = '';
  if (hairStyle === 'afro') {
    hairFront = `
      <path d="M56 76 C64 54, 82 48, 100 48 C118 48, 136 54, 144 76 C134 62, 118 56, 100 56 C82 56, 66 62, 56 76 Z" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'braids') {
    hairFront = `
      <path d="M55 78 C64 52, 84 46, 100 46 C116 46, 136 52, 145 78 C132 62, 114 56, 100 56 C86 56, 68 62, 55 78 Z" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'curlyLong') {
    hairFront = `
      <circle cx="68" cy="54" r="16" fill="${hairColor}" />
      <circle cx="90" cy="48" r="15" fill="${hairColor}" />
      <circle cx="112" cy="48" r="15" fill="${hairColor}" />
      <circle cx="132" cy="54" r="16" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'wavyLong') {
    hairFront = `
      <path d="M52 80 C56 46, 80 34, 104 36 C126 38, 144 50, 148 80 C136 62, 118 52, 96 54 C76 56, 62 66, 52 80 Z" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'straightBob') {
    hairFront = `
      <path d="M54 74 C58 46, 78 36, 100 36 C122 36, 142 46, 146 74 L138 74 C132 66, 116 64, 100 64 C84 64, 68 66, 62 74 Z" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'longStraight') {
    hairFront = `
      <path d="M52 78 C58 46, 78 34, 100 34 C122 34, 142 46, 148 78 C134 58, 116 50, 100 50 C84 50, 66 58, 52 78 Z" fill="${hairColor}" />
    `;
  } else if (hairStyle === 'shortFade') {
    // Corte Fade Afro mais baixo na testa, fechando os cantos/têmporas até as orelhas
    hairFront = `
      <path d="M54 96 L54 58 C54 40, 68 32, 100 32 C132 32, 146 40, 146 58 L146 96 L136 96 L136 68 C136 64, 128 62, 100 62 C72 62, 64 64, 64 68 L64 96 Z" fill="${hairColor}" />
      <circle cx="64" cy="46" r="10" fill="${hairColor}" />
      <circle cx="77" cy="39" r="11" fill="${hairColor}" />
      <circle cx="92" cy="36" r="12" fill="${hairColor}" />
      <circle cx="108" cy="36" r="12" fill="${hairColor}" />
      <circle cx="123" cy="39" r="11" fill="${hairColor}" />
      <circle cx="136" cy="46" r="10" fill="${hairColor}" />
      <path d="M68 50 Q82 44 96 49 M104 48 Q118 43 132 50" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2" stroke-linecap="round" />
    `;
  } else if (hairStyle === 'shortCurly') {
    // Cacheado Masculino com cachos mais baixos na testa e têmporas preenchidas
    hairFront = `
      <path d="M54 96 L54 60 C54 40, 72 28, 100 28 C128 28, 146 40, 146 60 L146 96 L136 96 L136 68 L64 68 L64 96 Z" fill="${hairColor}" />
      <circle cx="62" cy="56" r="13" fill="${hairColor}" />
      <circle cx="75" cy="44" r="15" fill="${hairColor}" />
      <circle cx="93" cy="39" r="16" fill="${hairColor}" />
      <circle cx="112" cy="40" r="16" fill="${hairColor}" />
      <circle cx="128" cy="46" r="14" fill="${hairColor}" />
      <circle cx="139" cy="57" r="12" fill="${hairColor}" />
      <circle cx="72" cy="60" r="11" fill="${hairColor}" />
      <circle cx="89" cy="58" r="12" fill="${hairColor}" />
      <circle cx="107" cy="59" r="11" fill="${hairColor}" />
      <circle cx="124" cy="60" r="10" fill="${hairColor}" />
      <path d="M70 48 A7 7 0 0 1 82 46 M94 44 A8 8 0 0 1 108 44 M116 50 A6 6 0 0 1 128 50 M83 59 A6 6 0 0 1 95 60" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2.2" stroke-linecap="round" />
    `;
  } else if (hairStyle === 'shortSidePart') {
    // Corte Social com risca lateral, topete mais baixo e têmporas fechadas
    hairFront = `
      <path d="M54 96 L54 56 C54 40, 68 30, 76 38 C84 28, 104 24, 124 28 C140 32, 146 46, 146 60 L146 96 L136 96 L136 66 C120 66, 94 64, 76 54 C68 62, 64 68, 64 96 Z" fill="${hairColor}" />
      <path d="M76 38 L76 54" stroke="${skin}" stroke-width="2.2" stroke-linecap="round" />
      <path d="M82 40 C98 34, 118 36, 134 46 M86 50 C102 46, 118 48, 132 54" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="2.2" stroke-linecap="round" />
    `;
  } else if (hairStyle === 'shortWavy') {
    // Topete Ondulado Despojado mais baixo e sem aberturas laterais
    hairFront = `
      <path d="M54 96 L54 56 C54 38, 76 24, 106 24 C132 24, 146 38, 146 58 L146 96 L136 96 L136 64 C122 68, 104 68, 88 60 C80 66, 70 66, 64 62 L64 96 Z" fill="${hairColor}" />
      <path d="M72 40 Q96 30 122 40 M80 50 Q104 44 126 52" fill="none" stroke="#FFFFFF" stroke-opacity="0.18" stroke-width="2.4" stroke-linecap="round" />
    `;
  } else if (hairStyle === 'shortSpiky') {
    // Corte Masculino Desfiado / Texturizado mais baixo na testa e cantos fechados
    hairFront = `
      <path d="M54 96 L54 58 C54 44, 60 38, 70 32 L68 24 L82 30 L94 20 L104 28 L118 20 L124 30 L138 26 L134 36 C142 42, 146 48, 146 60 L146 96 L136 96 L136 68 L128 60 L120 68 L110 58 L100 68 L90 58 L80 68 L70 58 L64 68 L64 96 Z" fill="${hairColor}" />
      <path d="M78 38 L86 50 M98 34 L102 50 M118 36 L114 50" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="2" stroke-linecap="round" />
    `;
  } else if (hairStyle === 'mediumSlick') {
    // Cabelo Masculino Médio Repartido ao Meio (Curtain Bangs) emoldurando o rosto
    hairFront = `
      <path d="M52 96 C50 64, 58 40, 76 32 C88 26, 96 28, 100 34 C104 28, 112 26, 124 32 C142 40, 150 64, 148 96 L136 96 C136 76, 126 64, 100 50 C74 64, 64 76, 64 96 Z" fill="${hairColor}" />
      <path d="M96 36 C82 46, 68 58, 60 76 M104 36 C118 46, 132 58, 140 76" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="2.2" stroke-linecap="round" />
    `;
  }

  // Facial hair for some male avatars
  let beardSvg = '';
  if (beard === 'shortBeard') {
    beardSvg = `
      <path d="M60 108 C62 134, 78 148, 100 148 C122 148, 138 134, 140 108 C134 124, 120 134, 100 134 C80 134, 66 124, 60 108 Z" fill="${hairColor}" opacity="0.9" />
    `;
  } else if (beard === 'stubble') {
    beardSvg = `
      <path d="M62 112 C64 134, 80 146, 100 146 C120 146, 136 134, 138 112 C132 126, 118 134, 100 134 C82 134, 68 126, 62 112 Z" fill="${hairColor}" opacity="0.25" />
    `;
  }

  // Mouth: strictly 'sorridente' (warm friendly smile) or 'serio' (composed, calm, confident expression)
  const mouthSvg =
    expression === 'sorridente'
      ? `
        <path d="M84 120 Q100 133 116 120 Z" fill="#FFFFFF" stroke="#2C1B18" stroke-width="2.5" stroke-linejoin="round" />
        <path d="M83 120 Q100 134 117 120" fill="none" stroke="#2C1B18" stroke-width="3" stroke-linecap="round" />
      `
      : `
        <path d="M88 123 Q100 125 112 122" fill="none" stroke="#2C1B18" stroke-width="3.2" stroke-linecap="round" />
      `;

  // Eyes: clean, friendly open eyes with catchlight (never X, never dizzy)
  const eyelashes =
    gender === 'F'
      ? `
        <path d="M72 88 L68 85 M128 88 L132 85" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" />
      `
      : '';

  const blushSvg = blush
    ? `
      <ellipse cx="72" cy="106" rx="7" ry="4" fill="${blush}" opacity="0.35" />
      <ellipse cx="128" cy="106" rx="7" ry="4" fill="${blush}" opacity="0.35" />
    `
    : '';

  const glassesSvg = glasses
    ? `
      <g stroke="#1E293B" stroke-width="2.6" fill="none">
        <rect x="66" y="81" width="26" height="18" rx="6" fill="#FFFFFF" fill-opacity="0.15" />
        <rect x="108" y="81" width="26" height="18" rx="6" fill="#FFFFFF" fill-opacity="0.15" />
        <line x1="92" y1="89" x2="108" y2="89" />
        <line x1="56" y1="87" x2="66" y2="89" />
        <line x1="134" y1="89" x2="144" y2="87" />
      </g>
    `
    : '';

  const earringsSvg = earrings
    ? `
      <circle cx="52" cy="106" r="3.5" fill="#F59E0B" />
      <circle cx="148" cy="106" r="3.5" fill="#F59E0B" />
    `
    : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
    <rect width="200" height="200" rx="40" fill="${bg}" />
    ${hairBack}
    <!-- Pescoço e Ombros -->
    <path d="M84 134 L84 162 L116 162 L116 134 Z" fill="${skinShadow}" />
    <path d="M38 200 C38 164, 64 152, 100 152 C136 152, 162 164, 162 200 Z" fill="${shirtColor}" />
    <path d="M78 153 Q100 172 122 153" fill="none" stroke="${shirtAccent}" stroke-width="5" stroke-linecap="round" />
    <!-- Orelhas -->
    <circle cx="54" cy="96" r="10" fill="${skin}" />
    <circle cx="146" cy="96" r="10" fill="${skin}" />
    ${earringsSvg}
    <!-- Rosto (formato oval natural, menos esférico nas têmporas) -->
    <rect x="56" y="46" width="88" height="100" rx="34" ry="42" fill="${skin}" />
    ${beardSvg}
    ${blushSvg}
    <!-- Sobrancelhas naturais -->
    <path d="M70 76 Q80 71 89 75" fill="none" stroke="#2C1B18" stroke-width="3.2" stroke-linecap="round" />
    <path d="M111 75 Q120 71 130 76" fill="none" stroke="#2C1B18" stroke-width="3.2" stroke-linecap="round" />
    <!-- Olhos vivos e expressivos -->
    ${eyelashes}
    <circle cx="80" cy="90" r="5.2" fill="#1E293B" />
    <circle cx="120" cy="90" r="5.2" fill="#1E293B" />
    <circle cx="81.8" cy="88.2" r="1.8" fill="#FFFFFF" />
    <circle cx="121.8" cy="88.2" r="1.8" fill="#FFFFFF" />
    <!-- Nariz -->
    <path d="M100 92 L98 106 Q100 109 104 106" fill="none" stroke="${skinShadow}" stroke-width="2.8" stroke-linecap="round" />
    <!-- Boca -->
    ${mouthSvg}
    ${glassesSvg}
    <!-- Cabelo Frontal -->
    ${hairFront}
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  {
    id: 'f-negra-sorridente',
    name: 'Dandara',
    label: 'Mulher Negra • Sorridente',
    gender: 'F',
    expression: 'sorridente',
    url: buildAvataaarSvg({
      id: 'f-negra-sorridente',
      name: 'Dandara',
      label: 'Mulher Negra • Sorridente',
      gender: 'F',
      expression: 'sorridente',
      bg: '#E8F3E8',
      skin: '#6B3E26',
      skinShadow: '#522E1B',
      hairColor: '#1C1311',
      hairStyle: 'afro',
      shirtColor: '#476F44',
      shirtAccent: '#FAFAFA',
      earrings: true,
      blush: '#D97757',
    }),
  },
  {
    id: 'm-negro-serio',
    name: 'Ícaro',
    label: 'Homem Negro • Confiante',
    gender: 'M',
    expression: 'serio',
    url: buildAvataaarSvg({
      id: 'm-negro-serio',
      name: 'Ícaro',
      label: 'Homem Negro • Confiante',
      gender: 'M',
      expression: 'serio',
      bg: '#E2E8F0',
      skin: '#613722',
      skinShadow: '#4A2817',
      hairColor: '#18110F',
      hairStyle: 'shortFade',
      shirtColor: '#0A2B4E',
      shirtAccent: '#94A3B8',
      beard: 'shortBeard',
    }),
  },
  {
    id: 'f-parda-sorridente',
    name: 'Camila',
    label: 'Mulher Parda • Sorridente',
    gender: 'F',
    expression: 'sorridente',
    url: buildAvataaarSvg({
      id: 'f-parda-sorridente',
      name: 'Camila',
      label: 'Mulher Parda • Sorridente',
      gender: 'F',
      expression: 'sorridente',
      bg: '#FEF3C7',
      skin: '#B97C56',
      skinShadow: '#996240',
      hairColor: '#2E1A12',
      hairStyle: 'curlyLong',
      shirtColor: '#D97706',
      shirtAccent: '#FEF3C7',
      earrings: true,
      blush: '#E11D48',
    }),
  },
  {
    id: 'm-pardo-sorridente',
    name: 'Mateus',
    label: 'Homem Pardo • Sorridente',
    gender: 'M',
    expression: 'sorridente',
    url: buildAvataaarSvg({
      id: 'm-pardo-sorridente',
      name: 'Mateus',
      label: 'Homem Pardo • Sorridente',
      gender: 'M',
      expression: 'sorridente',
      bg: '#DBEAFE',
      skin: '#B47854',
      skinShadow: '#935D3D',
      hairColor: '#241610',
      hairStyle: 'shortCurly',
      shirtColor: '#1E40AF',
      shirtAccent: '#93C5FD',
      beard: 'stubble',
    }),
  },
  {
    id: 'f-branca-sorridente',
    name: 'Helena',
    label: 'Mulher Branca • Sorridente',
    gender: 'F',
    expression: 'sorridente',
    url: buildAvataaarSvg({
      id: 'f-branca-sorridente',
      name: 'Helena',
      label: 'Mulher Branca • Sorridente',
      gender: 'F',
      expression: 'sorridente',
      bg: '#FCE7F3',
      skin: '#F7D7C4',
      skinShadow: '#DFB69F',
      hairColor: '#9A3412',
      hairStyle: 'wavyLong',
      shirtColor: '#0A2B4E',
      shirtAccent: '#FBCFE8',
      earrings: true,
      blush: '#F43F5E',
    }),
  },
  {
    id: 'm-branco-serio',
    name: 'Lucas',
    label: 'Homem Branco • Sério',
    gender: 'M',
    expression: 'serio',
    url: buildAvataaarSvg({
      id: 'm-branco-serio',
      name: 'Lucas',
      label: 'Homem Branco • Sério',
      gender: 'M',
      expression: 'serio',
      bg: '#E0F2FE',
      skin: '#F5D3BE',
      skinShadow: '#D8B19A',
      hairColor: '#5C3A21',
      hairStyle: 'shortSidePart',
      shirtColor: '#476F44',
      shirtAccent: '#DCFCE7',
      glasses: true,
    }),
  },
  {
    id: 'f-asiatica-sorridente',
    name: 'Mei',
    label: 'Mulher Asiática • Sorridente',
    gender: 'F',
    expression: 'sorridente',
    url: buildAvataaarSvg({
      id: 'f-asiatica-sorridente',
      name: 'Mei',
      label: 'Mulher Asiática • Sorridente',
      gender: 'F',
      expression: 'sorridente',
      bg: '#F3E8FF',
      skin: '#F4D4B8',
      skinShadow: '#D9B393',
      hairColor: '#171717',
      hairStyle: 'straightBob',
      shirtColor: '#6D28D9',
      shirtAccent: '#EDE9FE',
      glasses: true,
      blush: '#FB7185',
    }),
  },
  {
    id: 'm-asiatico-serio',
    name: 'Kenji',
    label: 'Homem Asiático • Sério',
    gender: 'M',
    expression: 'serio',
    url: buildAvataaarSvg({
      id: 'm-asiatico-serio',
      name: 'Kenji',
      label: 'Homem Asiático • Sério',
      gender: 'M',
      expression: 'serio',
      bg: '#ECFDF5',
      skin: '#F1D1B5',
      skinShadow: '#D4AF90',
      hairColor: '#171717',
      hairStyle: 'shortSpiky',
      shirtColor: '#1E293B',
      shirtAccent: '#6EE7B7',
    }),
  },
  {
    id: 'f-indigena-seria',
    name: 'Yara',
    label: 'Mulher Indígena • Confiante',
    gender: 'F',
    expression: 'serio',
    url: buildAvataaarSvg({
      id: 'f-indigena-seria',
      name: 'Yara',
      label: 'Mulher Indígena • Confiante',
      gender: 'F',
      expression: 'serio',
      bg: '#FFEDD5',
      skin: '#C48157',
      skinShadow: '#A3653E',
      hairColor: '#141414',
      hairStyle: 'longStraight',
      shirtColor: '#476F44',
      shirtAccent: '#FED7AA',
      earrings: true,
    }),
  },
  {
    id: 'm-indigena-sorridente',
    name: 'Cauã',
    label: 'Homem Indígena • Sorridente',
    gender: 'M',
    expression: 'sorridente',
    url: buildAvataaarSvg({
      id: 'm-indigena-sorridente',
      name: 'Cauã',
      label: 'Homem Indígena • Sorridente',
      gender: 'M',
      expression: 'sorridente',
      bg: '#FEF9C3',
      skin: '#C07D53',
      skinShadow: '#9E5F39',
      hairColor: '#171717',
      hairStyle: 'mediumSlick',
      shirtColor: '#0A2B4E',
      shirtAccent: '#FDE047',
    }),
  },
  {
    id: 'f-negra-trancas',
    name: 'Aline',
    label: 'Mulher Negra (Tranças) • Séria',
    gender: 'F',
    expression: 'serio',
    url: buildAvataaarSvg({
      id: 'f-negra-trancas',
      name: 'Aline',
      label: 'Mulher Negra (Tranças) • Séria',
      gender: 'F',
      expression: 'serio',
      bg: '#E0E7FF',
      skin: '#7A492E',
      skinShadow: '#5D3520',
      hairColor: '#1C1311',
      hairStyle: 'braids',
      shirtColor: '#3730A3',
      shirtAccent: '#C7D2FE',
      earrings: true,
    }),
  },
  {
    id: 'm-branco-sorridente',
    name: 'Gabriel',
    label: 'Homem Branco • Sorridente',
    gender: 'M',
    expression: 'sorridente',
    url: buildAvataaarSvg({
      id: 'm-branco-sorridente',
      name: 'Gabriel',
      label: 'Homem Branco • Sorridente',
      gender: 'M',
      expression: 'sorridente',
      bg: '#F1F5F9',
      skin: '#F6D5C1',
      skinShadow: '#DAB29B',
      hairColor: '#B45309',
      hairStyle: 'shortWavy',
      shirtColor: '#0F766E',
      shirtAccent: '#99F6E4',
    }),
  },
];

// Mapa explícito para garantir que cada pessoa mock tenha seu personagem exato (gênero e etnia diversos)
const KNOWN_MEMBER_AVATARS: Record<string, string> = {
  'ana silva': 'f-negra-sorridente',
  'mateus rocha': 'm-pardo-sorridente',
  'julia costa': 'f-branca-sorridente',
  'lucas mendes': 'm-branco-serio',
  'fernanda souza': 'f-parda-sorridente',
  'roberto alves': 'm-negro-serio',
  'maria santos': 'f-asiatica-sorridente',
  'carla mendonça': 'f-indigena-seria',
  'beatriz lima': 'f-negra-trancas',
  'gabriel santos': 'm-branco-sorridente',
  'mariana rocha': 'f-parda-sorridente',
  'cauã oliveira': 'm-indigena-sorridente',
  'kenji sato': 'm-asiatico-serio',
};

const MALE_FIRST_NAMES = new Set([
  'mateus', 'lucas', 'roberto', 'gabriel', 'icaro', 'ícaro', 'kenji', 'caua', 'cauã',
  'joao', 'joão', 'pedro', 'carlos', 'rafael', 'bruno', 'diego', 'tiago', 'thiago',
  'andre', 'andré', 'felipe', 'guilherme', 'leonardo', 'rodrigo', 'daniel', 'marcos',
  'admin',
]);

// Retorna um avatar determinístico respeitando o gênero do nome para nunca atribuir barba a nome feminino ou vice-versa
export function getAvatarBySeed(nameOrSeed: string): string {
  if (!nameOrSeed) return AVATAR_OPTIONS[0].url;
  const normalized = nameOrSeed.trim().toLowerCase();

  const knownId = KNOWN_MEMBER_AVATARS[normalized];
  if (knownId) {
    const found = AVATAR_OPTIONS.find(a => a.id === knownId);
    if (found) return found.url;
  }

  const firstName = normalized.split(/\s+/)[0];
  const isMale =
    MALE_FIRST_NAMES.has(firstName) ||
    (firstName.endsWith('o') && !firstName.endsWith('socorro') && !firstName.endsWith('consuelo'));

  const pool = AVATAR_OPTIONS.filter(a => a.gender === (isMale ? 'M' : 'F'));
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return pool[hash % pool.length].url;
}

// --- Catálogo de Imagens de Roupas por Categoria ---
// 100% fotos de peças isoladas em cabide ou dobradas (flat-lay), sem modelos humanos posando.
export interface ClothingPhotoOption {
  label: string;
  url: string;
}

export const CLOTHING_CATALOG_BY_CATEGORY: Record<string, ClothingPhotoOption[]> = {
  blusas: [
    {
      label: 'Camisa Verde Oliva',
      url: camisaVerdeOliva,
    },
    {
      label: 'Suéter de Tricô Dobrado',
      url: 'https://images.pexels.com/photos/45982/pexels-photo-45982.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Jaqueta Jeans',
      url: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Blazer / Casaco Alfaiataria',
      url: 'https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ],
  calcas: [
    {
      label: 'Calça Jeans Clássica',
      url: 'https://images.pexels.com/photos/603022/pexels-photo-603022.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Jeans Dobrado Azul',
      url: 'https://images.pexels.com/photos/52518/jeans-pants-blue-shop-52518.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Kit Calça Jeans Casual',
      url: 'https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Calça Jeans Escura',
      url: 'https://images.pexels.com/photos/4210866/pexels-photo-4210866.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ],
  vestidos: [
    {
      label: 'Vestido Mostarda com Bolso',
      url: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Vestido Leve Verão',
      url: 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Vestido Midi Casual',
      url: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Vestido Elegante',
      url: 'https://images.pexels.com/photos/1755428/pexels-photo-1755428.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ],
  acessorios: [
    {
      label: 'Bolsa Tiracolo Couro Caramelo',
      url: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Par de Tênis Casual',
      url: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Óculos de Sol Clássico',
      url: 'https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      label: 'Sapato & Acessórios Couro',
      url: 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ],
};

// Utilitário para comprimir imagem enviada pelo usuário via Canvas antes de salvar no localStorage (~15KB a 30KB)
export function compressImageFile(file: File, maxWidth = 440, maxHeight = 550, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Erro ao ler o arquivo de imagem.'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Arquivo selecionado não é uma imagem válida.'));
      img.onload = () => {
        let { width, height } = img;
        const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Não foi possível processar a imagem.'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        // Tenta WebP primeiro (menor tamanho), com fallback automático do navegador para JPEG
        let dataUrl = canvas.toDataURL('image/webp', quality);
        if (!dataUrl.startsWith('data:image/webp')) {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(dataUrl);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
}
