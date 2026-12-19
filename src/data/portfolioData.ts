export type Lang = 'pt' | 'en';
export type SignalMode = 'clean' | 'crt' | 'glitch';
export type WorkCategory = 'all' | 'exhibitions' | 'sound' | 'visual' | 'education';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface GalleryImage {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface WorkItem {
  id: string;
  index: string;
  category: Exclude<WorkCategory, 'all'>;
  year: string;
  location: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
  details?: LocalizedText[];
  tags: string[];
  cover: string;
  coverAlt: LocalizedText;
  coverAspect?: 'landscape' | 'portrait' | 'square';
  featured?: boolean;
  tone?: 'sky' | 'lavender' | 'yellow' | 'night' | 'rose' | 'paper';
  gallery: GalleryImage[];
  externalLink?: { label: LocalizedText; url: string };
  credits?: string;
}

export interface TimelineItem {
  tag: string;
  title: LocalizedText;
  place: LocalizedText;
}

export const SOCIAL_LINKS = {
  spotify: 'https://open.spotify.com/intl-pt/artist/3K7PqLyQtGyMVrMeQ0CEWv?si=2tAWLcFGRAyJRWKGBCnPzw',
  spotifyEmbed: 'https://open.spotify.com/embed/artist/3K7PqLyQtGyMVrMeQ0CEWv?utm_source=generator&theme=0',
  soundcloud: 'https://soundcloud.com/leonthewizzzard/leon-the-wizard-magic-tricks',
  soundcloudProfile: 'https://soundcloud.com/leonthewizzzard',
  soundcloudEmbed:
    'https://w.soundcloud.com/player/?visual=true&url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F2453734848&show_artwork=true&color=%23f4ef2e',
  instagram: 'https://www.instagram.com/leon.thewizard/',
  instagramTrambolho: 'https://www.instagram.com/trambolho.rec/',
  instagramBoate: 'https://www.instagram.com/boatefantasma/',
  instagramPlano: 'https://www.instagram.com/_____aberto/',
  linkedin: 'https://www.linkedin.com/in/leonardo-mac%C3%AAdo',
  emailBusiness: 'leonardomacedobusiness@gmail.com',
  emailTrambolho: 'trambolho.rec.wizzard@gmail.com',
};

export const MIXTAPE_TRACKLIST = [
  '1. Daft Punk — Giorgio by Moroder (Intro)',
  '2. Leo Pol — This Must Be Illegal',
  '3. Jesper Ryom — Deep Blues',
  '4. COEO — Coast to Coast',
  '5. Lawrence Guy — I Saw You for the First Time',
  '6. Tell — Cool Bananas',
  '7. Oliver Dollar & Jimi Jules — Pushing On',
  '8. Monkey Safari — Safe',
  '9. Phoenix — Love Like a Sunset (Fabrício Peçanha Remix)',
  '10. CamelPhat — NYP2',
  '11. Cassius — Feeling for You',
  '12. Nicolas Jaar — What My Last Girl Put Me Through',
];

export const HERO_PERSONAS = [
  {
    id: 'photo',
    label: { pt: 'FOTO', en: 'PHOTO' },
    src: '/assets/leo-portrait-hero.webp',
    alt: {
      pt: 'Retrato de Leonardo Macêdo sentado em fundo claro',
      en: 'Portrait of Leonardo Macêdo seated against a light backdrop',
    },
    caption: { pt: 'CRATEÚS → FORTALEZA', en: 'CRATEÚS → FORTALEZA' },
    objectPosition: 'center top',
  },
  {
    id: 'lowpoly',
    label: { pt: 'AVATAR 3D', en: '3D AVATAR' },
    src: '/assets/leo-lowpoly-avatar.webp',
    alt: {
      pt: 'Avatar low-poly 3D de Leonardo Macêdo',
      en: 'Low-poly 3D avatar of Leonardo Macêdo',
    },
    caption: { pt: 'PLAYER SPECIAL · @TRAMBOLHO.REC', en: 'PLAYER SPECIAL · @TRAMBOLHO.REC' },
    objectPosition: 'center 22%',
  },
  {
    id: 'guitar',
    label: { pt: 'GLITCH', en: 'GLITCH' },
    src: '/assets/leo-glitch-guitar.webp',
    alt: {
      pt: 'Leonardo Macêdo tocando guitarra em imagem com efeito glitch',
      en: 'Leonardo Macêdo playing electric guitar in a glitched frame',
    },
    caption: { pt: 'ANALOG FEEDBACK · GUITARRA', en: 'ANALOG FEEDBACK · GUITAR' },
    objectPosition: 'center center',
  },
] as const;

export const BIO_TIMELINE: TimelineItem[] = [
  {
    tag: 'EDU',
    title: {
      pt: 'Pedagogia (em andamento) & bolsista PIBID / CAPES',
      en: 'Pedagogy undergraduate & PIBID / CAPES fellow',
    },
    place: {
      pt: 'Universidade Estadual do Ceará (UECE)',
      en: 'State University of Ceará (UECE)',
    },
  },
  {
    tag: 'CENA',
    title: {
      pt: 'Princípios Básicos de Teatro (concluído)',
      en: 'Basic Principles of Theater (completed)',
    },
    place: {
      pt: 'Theatro José de Alencar · Fortaleza-CE',
      en: 'Theatro José de Alencar · Fortaleza-CE',
    },
  },
  {
    tag: 'RES',
    title: {
      pt: 'Residência Navegadores do Tempo',
      en: 'Time Navigators Residency (Navegadores do Tempo)',
    },
    place: {
      pt: 'Porto Iracema das Artes (CE)',
      en: 'Porto Iracema das Artes (CE)',
    },
  },
  {
    tag: 'SOM',
    title: {
      pt: 'Síntese Analógica e Digital',
      en: 'Analog & Digital Synthesis',
    },
    place: {
      pt: 'Platô Studio · com Gabriel Rolim @rollinos (SP)',
      en: 'Platô Studio · with Gabriel Rolim @rollinos (SP)',
    },
  },
  {
    tag: 'ÁUDIO',
    title: {
      pt: 'Curso técnico de áudio & atuação técnica',
      en: 'Technical audio course & audio technician',
    },
    place: {
      pt: 'Ateliê Arte Urgente · com Bebeco Baltuodonis',
      en: 'Ateliê Arte Urgente · with Bebeco Baltuodonis',
    },
  },
  {
    tag: 'MUSEU',
    title: {
      pt: 'Estágio educativo e cultural',
      en: 'Cultural & museum internship',
    },
    place: {
      pt: 'Museu Ferroviário Estação João Felipe',
      en: 'João Felipe Railway Museum',
    },
  },
  {
    tag: 'CLUBE',
    title: {
      pt: 'Produtor, VJ, DJ & curador',
      en: 'Producer, VJ, DJ & curator',
    },
    place: {
      pt: '@boatefantasma & Plano Aberto (@_____aberto)',
      en: '@boatefantasma & Plano Aberto (@_____aberto)',
    },
  },
];

export const SOFTWARE_STACK = [
  { name: 'Ableton Live 11', role: { pt: 'Produção & live', en: 'Production & live' } },
  { name: 'Resolume', role: { pt: 'VJ & projeção', en: 'VJ & mapping' } },
  { name: 'TouchDesigner', role: { pt: 'Visual generativo', en: 'Generative visuals' } },
  { name: 'Sony Vegas', role: { pt: 'Edição de vídeo', en: 'Video editing' } },
  { name: 'Audacity', role: { pt: 'Áudio & glitch', en: 'Audio & databend' } },
  { name: 'Serato DJ', role: { pt: 'Discotecagem', en: 'DJ performance' } },
  { name: 'Pioneer rekordbox', role: { pt: 'CDJs & XDJs', en: 'CDJs & XDJs' } },
];

export const KEYWORDS: LocalizedText[] = [
  { pt: 'Arte-Educação', en: 'Art Education' },
  { pt: 'Imagem & Som', en: 'Image & Sound' },
  { pt: 'Produção Musical', en: 'Music Production' },
  { pt: 'Videoart', en: 'Videoart' },
  { pt: 'Glitch Art', en: 'Glitch Art' },
  { pt: 'Gestão de Projetos', en: 'Project Management' },
  { pt: 'Malabarismo', en: 'Juggling' },
  { pt: 'Artes Visuais', en: 'Visual Arts' },
  { pt: 'Feedback Analógico', en: 'Analog Feedback' },
];

export const WORKS: WorkItem[] = [
  {
    id: 'doggos-dream',
    index: '01',
    category: 'exhibitions',
    year: '2024 / 2026',
    location: 'Brooklyn, New York · USA',
    title: {
      pt: 'Doggos Dream',
      en: 'Doggos Dream',
    },
    subtitle: {
      pt: 'Exposição Hechyoeomoyeo · Kinship Gallery',
      en: 'Hechyoeomoyeo exhibition · Kinship Gallery',
    },
    role: {
      pt: 'Tinta sobre papel coreano · Arte visual',
      en: 'Paint on Korean paper · Visual art',
    },
    description: {
      pt: 'Exibida na mostra coletiva Hechyoeomoyeo, na Kinship Gallery (Brooklyn, Nova York, 2026). A obra medita sobre companheirismo e o espírito selvagem dentro da vida doméstica, usando estética glitch para fraturar e reimaginar o imaginário rural brasileiro em diálogo com o simbolismo canino universal.',
      en: 'Exhibited in the Hechyoeomoyeo group show at Kinship Gallery (Brooklyn, New York, 2026). The work meditates on companionship and the wild spirit within domesticated life, using glitch aesthetics to fracture and reimagine themes — merging Brazilian rural imagery with universal canine symbolism.',
    },
    details: [
      {
        pt: 'Técnica: tinta sobre papel coreano (original 2024)',
        en: 'Medium: Paint on Korean paper (original 2024)',
      },
      {
        pt: 'Série de 4 estudos em deslocamento de cor, varredura e ruído',
        en: 'Series of 4 studies exploring color drift, scan noise, and fracture',
      },
      {
        pt: 'Exposição: Hechyoeomoyeo — Kinship Gallery, Brooklyn, NY (2026)',
        en: 'Exhibition: Hechyoeomoyeo — Kinship Gallery, Brooklyn, NY (2026)',
      },
    ],
    tags: ['Kinship Gallery', 'NYC 2026', 'Glitch', 'Korean Paper'],
    cover: '/assets/doggos-dream-kinship-ny.webp',
    coverAlt: {
      pt: 'Série Doggos Dream exposta em parede de concreto na Kinship Gallery em Brooklyn, Nova York',
      en: 'Doggos Dream series displayed on a concrete wall at Kinship Gallery in Brooklyn, New York',
    },
    coverAspect: 'landscape',
    featured: true,
    tone: 'sky',
    gallery: [
      {
        src: '/assets/doggos-dream-kinship-ny.webp',
        alt: {
          pt: 'Registro da obra Doggos Dream na Kinship Gallery',
          en: 'Installation view of Doggos Dream at Kinship Gallery',
        },
        caption: {
          pt: 'Leon, the Wizard — "Doggos Dream" (2024), exibida em 2026 na Kinship Gallery, Brooklyn, NY.',
          en: 'Leon, the Wizard — "Doggos Dream" (2024), exhibited in 2026 at Kinship Gallery, Brooklyn, NY.',
        },
      },
    ],
  },
  {
    id: 'antropocenas-r3mix',
    index: '02',
    category: 'exhibitions',
    year: '2025',
    location: 'MIS-CE · Fortaleza-CE',
    title: {
      pt: 'ANTROPOCENAS R3MIX',
      en: 'ANTROPOCENAS R3MIX',
    },
    subtitle: {
      pt: 'Museu da Imagem e do Som · #OcupaMis2025',
      en: 'Museum of Image and Sound · #OcupaMis2025',
    },
    role: {
      pt: 'Captação, mixagem de som e trilha sonora',
      en: 'Sound capture, mixing & soundtrack',
    },
    description: {
      pt: 'Participação na ocupação #OcupaMis2025 no Museu da Imagem e do Som do Ceará (MIS-CE), assinando captação, mixagem de som e trilha sonora ao lado de Mariah Duarte.',
      en: 'Featured in the #OcupaMis2025 occupation at the Museum of Image and Sound of Ceará (MIS-CE), delivering field recording, sound mixing, and original soundtrack alongside Mariah Duarte.',
    },
    credits:
      'Direção e Roteiro: Falteus e Bárbara Banida | Produção Executiva: Falteus | Voz: Bárbara Banida | Animação: Insiranomeaqui e Mateus Falcão | 3D: Rafí Texeira | Captação, Mixagem de Som e Trilha Sonora: Leonardo Macêdo e Mariah Duarte | Montagem: Fabienne Maia | Acessibilidade/Audiodescrição: Rafaela Vasconcelos | LSE/LIBRAS: Wiliana | Design: Falteus e Insiranomeaqui | Realização: Instituto Mirante / MIS-CE',
    tags: ['MIS-CE', '#OcupaMis2025', 'Trilha Sonora', 'Mixagem'],
    cover: '/assets/antropocenas-r3mix-mis.webp',
    coverAlt: {
      pt: 'Cartaz oficial de ANTROPOCENAS R3MIX no Museu da Imagem e do Som do Ceará',
      en: 'Official poster of ANTROPOCENAS R3MIX at the Museum of Image and Sound of Ceará',
    },
    coverAspect: 'portrait',
    featured: true,
    tone: 'paper',
    gallery: [
      {
        src: '/assets/antropocenas-r3mix-mis.webp',
        alt: {
          pt: 'Cartaz completo de ANTROPOCENAS R3MIX',
          en: 'Full poster of ANTROPOCENAS R3MIX',
        },
        caption: {
          pt: 'Cartaz oficial — Instituto Mirante / MIS-CE (#OcupaMis2025).',
          en: 'Official poster — Instituto Mirante / MIS-CE (#OcupaMis2025).',
        },
      },
    ],
  },
  {
    id: 'retratos-viajante',
    index: '03',
    category: 'exhibitions',
    year: '2024',
    location: 'Iguatu-CE · Teatro Humberto Teixeira',
    title: {
      pt: 'Retratos de um viajante em um lugar que o Sol queima mais forte',
      en: 'Portraits of a traveler in a place where the Sun burns stronger',
    },
    subtitle: {
      pt: 'Instalação audiovisual interativa · Lei Paulo Gustavo',
      en: 'Interactive audiovisual installation · Lei Paulo Gustavo',
    },
    role: {
      pt: 'Concepção, fotografia, som & performance',
      en: 'Concept, photography, sound & performance',
    },
    description: {
      pt: 'Instalação que entrelaça os três anos de vivência em Iguatu, o sertão cearense, o Rio Jaguaribe e a antiga estação ferroviária à saudade do mar de Fortaleza. Reúne monitor de 14", filmadora Sony Handycam, impressões fotográficas, computador, guitarra elétrica com pedais e participação direta do público.',
      en: 'An interactive audiovisual installation weaving three years living in Iguatu, the Ceará sertão, the Jaguaribe River, and the historic railway station with longing for the sea in Fortaleza. Features a 14" monitor, Sony Handycam, photo prints, electronic gear, electric guitar with pedals, and live audience interaction.',
    },
    details: [
      {
        pt: 'Apresentada no Teatro da Escola de Música Humberto Teixeira (Iguatu-CE)',
        en: 'Presented at Teatro da Escola de Música Humberto Teixeira (Iguatu-CE)',
      },
      {
        pt: 'Incentivo: Lei Paulo Gustavo / Ministério da Cultura / Prefeitura de Iguatu',
        en: 'Supported by: Lei Paulo Gustavo / Ministry of Culture / City of Iguatu',
      },
      {
        pt: 'Destaque de capa no Jornal A Praça (19 out 2024, págs. 14–15)',
        en: 'Featured spread in Jornal A Praça (Oct 19, 2024, pp. 14–15)',
      },
    ],
    tags: ['Instalação', 'Handycam', 'Rio Jaguaribe', 'Lei Paulo Gustavo'],
    cover: '/assets/instalacao-retratos-poster.webp',
    coverAlt: {
      pt: 'Instalação Retratos de um viajante com guitarra azul turquesa, monitor, fotos e cartaz',
      en: 'Installation Portraits of a traveler with seafoam guitar, monitor, prints and poster',
    },
    coverAspect: 'landscape',
    featured: true,
    tone: 'yellow',
    gallery: [
      {
        src: '/assets/instalacao-retratos-poster.webp',
        alt: {
          pt: 'Montagem e cartaz da instalação',
          en: 'Installation setup and poster',
        },
        caption: {
          pt: 'Guitarra elétrica, filmadora Handycam, impressões e cartaz oficial.',
          en: 'Electric guitar, Handycam, photographic prints and official poster.',
        },
      },
      {
        src: '/assets/jornal-a-praca-retratos.webp',
        alt: {
          pt: 'Matéria dupla no Jornal A Praça sobre a exposição',
          en: 'Double-page feature in Jornal A Praça about the exhibition',
        },
        caption: {
          pt: 'Jornal A Praça — Sábado, 19 de outubro de 2024 · Cidade, págs. 14–15.',
          en: 'Jornal A Praça — Saturday, October 19, 2024 · City, pp. 14–15.',
        },
      },
    ],
  },
  {
    id: 'oil-on-canvas-2023',
    index: '04',
    category: 'visual',
    year: '2023',
    location: 'Ceará',
    title: {
      pt: 'Oil on Canvas (Original)',
      en: 'Oil on Canvas (Original)',
    },
    subtitle: {
      pt: 'Pinturas a óleo · horizonte & matéria',
      en: 'Oil paintings · horizon & texture',
    },
    role: {
      pt: 'Pintura original',
      en: 'Original painting',
    },
    description: {
      pt: 'Investigação pictórica sobre o encontro entre céu, sol e maré — textura de tela aparente, empastamentos brancos, azuis profundos e rosas de fim de tarde que dialogam diretamente com sua pesquisa visual digital.',
      en: 'Pictorial investigation into sky, sun, and tide — visible canvas weave, white impasto waves, Prussian blues, and dusk rose tones that converse directly with his digital visual research.',
    },
    tags: ['Óleo sobre tela', '2023', 'Mar', 'Impasto'],
    cover: '/assets/oil-on-canvas-2023.webp',
    coverAlt: {
      pt: 'Pintura original a óleo sobre tela de um pôr do sol rosa sobre o mar azul',
      en: 'Original oil on canvas painting of a pink sunset over a deep blue sea',
    },
    coverAspect: 'portrait',
    featured: true,
    tone: 'rose',
    gallery: [
      {
        src: '/assets/oil-on-canvas-2023.webp',
        alt: {
          pt: 'Pintura a óleo original — pôr do sol e mar (2023)',
          en: 'Original oil painting — sunset and sea (2023)',
        },
        caption: {
          pt: 'Oil on canvas (Original), 2023.',
          en: 'Oil on canvas (Original), 2023.',
        },
      },
      {
        src: '/assets/pintura-oleo-azul-textura.webp',
        alt: {
          pt: 'Detalhe de pintura a óleo em tons de turquesa, índigo e branco',
          en: 'Detail of oil painting in turquoise, indigo and white tones',
        },
        caption: {
          pt: 'Estudo de matéria pictórica — turquesa, cobalto e empastamento.',
          en: 'Painterly texture study — turquoise, cobalt and impasto.',
        },
      },
    ],
  },
  {
    id: 'boate-fantasma',
    index: '05',
    category: 'sound',
    year: '2024–2026',
    location: 'Fortaleza-CE',
    title: {
      pt: '@boatefantasma',
      en: '@boatefantasma',
    },
    subtitle: {
      pt: 'Produção / VJing — @boatefantasma',
      en: 'Production / VJing — @boatefantasma',
    },
    role: {
      pt: 'Produção · Direção cênica · VJing',
      en: 'Production · Scenic design · VJing',
    },
    description: {
      pt: 'Festa/happening descrita como "invisible infinite" — criando paisagens sonoras para ambientes vazios. Atuação como produtor, VJ com TV CRT e iluminação ultravioleta, e composição cênica e instalativa do espaço.',
      en: 'Party/happening described as "invisible infinite" — creating soundscapes for empty environments. Producer, live VJ incorporating CRT television and UV lighting, and scenic/installative spatial composer.',
    },
    tags: ['Produção/VJing', 'CRT TV', 'Cenografia', 'Happening'],
    cover: '/assets/boate-fantasma-cenografia.webp',
    coverAlt: {
      pt: 'Produção e VJing na festa Boate Fantasma iluminada em roxo UV e vermelho com TV de tubo CRT',
      en: 'Production and VJing at Boate Fantasma lit in UV purple and red with a CRT television',
    },
    coverAspect: 'landscape',
    featured: true,
    tone: 'night',
    gallery: [
      {
        src: '/assets/boate-fantasma-cenografia.webp',
        alt: { pt: 'Produção/VJing Boate Fantasma com cabine Pioneer e TV CRT', en: 'Production/VJing Boate Fantasma with Pioneer booth and CRT TV' },
        caption: { pt: 'Produção/VJing @boatefantasma — cabine Pioneer, TV de tubo e iluminação UV.', en: 'Production/VJing @boatefantasma — Pioneer booth, CRT TV and UV lighting.' },
      },
      {
        src: '/assets/boate-fantasma-vjing-dark.webp',
        alt: { pt: 'Sessão noturna de VJing com TV CRT na Boate Fantasma', en: 'Late-night VJing session with CRT TV at Boate Fantasma' },
        caption: { pt: 'Produção/VJing Boate Fantasma — projeção em TV de tubo CRT.', en: 'Production/VJing Boate Fantasma — CRT television visuals.' },
      },
      {
        src: '/assets/boate-fantasma-equipe.webp',
        alt: { pt: 'Leonardo Macêdo e equipe na cabine @boatefantasma', en: 'Leonardo Macêdo and crew at the @boatefantasma booth' },
        caption: { pt: '@boatefantasma — equipe de produção e discotecagem.', en: '@boatefantasma — production and DJ crew.' },
      },
      {
        src: '/assets/crt-philco-leo-vjing.webp',
        alt: { pt: 'Leonardo Macêdo exibido em TV de tubo Philco com cabo RCA', en: 'Leonardo Macêdo displayed on a Philco CRT TV via RCA cable' },
        caption: { pt: 'Sinal ao vivo em TV de tubo Philco — pesquisa de vídeo analógico.', en: 'Live signal on a Philco CRT TV — analog video research.' },
      },
    ],
    externalLink: {
      label: { pt: 'Ver @boatefantasma', en: 'Open @boatefantasma' },
      url: SOCIAL_LINKS.instagramBoate,
    },
  },
  {
    id: 'workshop-glitch',
    index: '06',
    category: 'education',
    year: '2024',
    location: 'Iguatu-CE',
    title: {
      pt: 'Workshop: Introdução à Glitch Art',
      en: 'Workshop: Intro to Glitch Art',
    },
    subtitle: {
      pt: 'Arte-educação & experimentação digital',
      en: 'Art education & digital experimentation',
    },
    role: {
      pt: 'Ministrante / Educador',
      en: 'Instructor / Educator',
    },
    description: {
      pt: 'Oficina prática de introdução à glitch art ministrada por Leonardo Macêdo com apoio da Lei Paulo Gustavo, Ministério da Cultura e Prefeitura de Iguatu — explorando corrupção controlada de imagem, pixel sorting e estética do erro.',
      en: 'Hands-on introductory glitch art workshop led by Leonardo Macêdo with support from Lei Paulo Gustavo, Ministry of Culture, and City of Iguatu — exploring controlled image corruption, pixel sorting, and the aesthetics of error.',
    },
    tags: ['Workshop', 'Glitch Art', 'Arte-Educação', 'Lei Paulo Gustavo'],
    cover: '/assets/workshop-glitch-art.webp',
    coverAlt: {
      pt: 'Cartaz glitch e foto de Leonardo Macêdo ministrando workshop de introdução à glitch art',
      en: 'Glitch poster and photo of Leonardo Macêdo teaching an intro to glitch art workshop',
    },
    coverAspect: 'landscape',
    tone: 'yellow',
    gallery: [
      {
        src: '/assets/workshop-glitch-art.webp',
        alt: { pt: 'Cartaz e registro em sala do workshop', en: 'Poster and classroom photo of the workshop' },
        caption: {
          pt: 'Workshop de introdução à glitch art — Iguatu-CE.',
          en: 'Intro to glitch art workshop — Iguatu-CE.',
        },
      },
    ],
  },
  {
    id: 'plano-aberto',
    index: '07',
    category: 'sound',
    year: '2024–2026',
    location: 'Fortaleza-CE',
    title: {
      pt: 'Plano Aberto',
      en: 'Plano Aberto',
    },
    subtitle: {
      pt: 'Produtor, DJ e curador · @_____aberto',
      en: 'Producer, DJ & curator · @_____aberto',
    },
    role: {
      pt: 'Curadoria · Produção · DJ · Registro audiovisual',
      en: 'Curatorship · Production · DJ · Video capture',
    },
    description: {
      pt: 'Coletivo e encontro sonoro em espaços abertos de Fortaleza. Atuação na produção, discotecagem, curadoria artística e registro em filmadora analógica/digital.',
      en: 'Outdoor sonic collective and gathering in Fortaleza. Active in production, DJing, artistic curation, and handheld camcorder documentation.',
    },
    tags: ['Curadoria', 'DJ', 'Fortaleza', 'Handycam'],
    cover: '/assets/plano-aberto-pb-parque.webp',
    coverAlt: {
      pt: 'Leonardo Macêdo com amigos e equipe na Plano Aberto em parque arborizado',
      en: 'Leonardo Macêdo with friends and crew at Plano Aberto in a wooded park',
    },
    coverAspect: 'landscape',
    tone: 'paper',
    gallery: [
      {
        src: '/assets/plano-aberto-pb-parque.webp',
        alt: { pt: 'Leonardo Macêdo com amigos na Plano Aberto', en: 'Leonardo Macêdo with friends at Plano Aberto' },
      },
      {
        src: '/assets/plano-aberto-trio.webp',
        alt: { pt: 'Público reunido no parque em P&B', en: 'Crowd gathered at the park in B&W' },
      },
      {
        src: '/assets/plano-aberto-pb-camera.webp',
        alt: { pt: 'Leonardo operando filmadora no evento', en: 'Leonardo operating a camcorder at the event' },
      },
      {
        src: '/assets/plano-aberto-handycam.webp',
        alt: { pt: 'Registro com Handycam ao entardecer', en: 'Recording with Handycam at dusk' },
      },
      {
        src: '/assets/plano-aberto-dj-arvores.webp',
        alt: { pt: 'DJ set entre as árvores', en: 'DJ set beneath the trees' },
      },
    ],
    externalLink: {
      label: { pt: 'Ver @_____aberto', en: 'Open @_____aberto' },
      url: SOCIAL_LINKS.instagramPlano,
    },
  },
  {
    id: 'orbita-blue',
    index: '08',
    category: 'sound',
    year: '2024–2025',
    location: 'Praia do Futuro · Fortaleza-CE',
    title: {
      pt: 'Beach Club Orbita Blue',
      en: 'Orbita Blue Beach Club',
    },
    subtitle: {
      pt: 'DJ set à beira-mar · Pioneer CDJs',
      en: 'Seaside DJ set · Pioneer CDJs',
    },
    role: {
      pt: 'DJ',
      en: 'DJ',
    },
    description: {
      pt: 'Discotecagem no Beach Club Orbita Blue em Fortaleza-CE, conduzindo sets de frente para o mar.',
      en: 'Live DJ sets at Orbita Blue Beach Club in Fortaleza-CE, mixing seaside.',
    },
    tags: ['DJ', 'Fortaleza', 'Pioneer', 'Praia'],
    cover: '/assets/dj-orbita-blue.webp',
    coverAlt: {
      pt: 'Leonardo Macêdo discotecando na cabine do Beach Club Orbita Blue em Fortaleza',
      en: 'Leonardo Macêdo DJing at the Orbita Blue Beach Club booth in Fortaleza',
    },
    coverAspect: 'portrait',
    tone: 'sky',
    gallery: [
      {
        src: '/assets/dj-orbita-blue.webp',
        alt: { pt: 'DJ set no Orbita Blue', en: 'DJ set at Orbita Blue' },
      },
    ],
  },
  {
    id: 'tecnico-audio-urgente',
    index: '09',
    category: 'education',
    year: '2024',
    location: 'Ateliê Arte Urgente',
    title: {
      pt: 'Entendendo áudio em plataformas específicas',
      en: 'Understanding audio on specific platforms',
    },
    subtitle: {
      pt: 'Técnico de áudio · curso por Bebeco Baltuodonis',
      en: 'Audio technician · course by Bebeco Baltuodonis',
    },
    role: {
      pt: 'Técnico de áudio',
      en: 'Audio technician',
    },
    description: {
      pt: 'Atuação como técnico de áudio e montagem de sinal analógico/digital (pedais de reverb, controladora e amplificação) durante o curso ministrado por Bebeco Baltuodonis no Ateliê Arte Urgente.',
      en: 'Served as audio technician handling analog/digital signal routing (reverb pedals, DJ controller, and amplification) for the course led by Bebeco Baltuodonis at Ateliê Arte Urgente.',
    },
    tags: ['Técnico de Áudio', 'Pedais', 'Ateliê Arte Urgente'],
    cover: '/assets/audio-tecnico-pedais.webp',
    coverAlt: {
      pt: 'Pedal Behringer Digital Reverb sobre toalha de crochê conectado a amplificador Moug e controladora',
      en: 'Behringer Digital Reverb pedal on crochet lace wired to a Moug amp and DJ controller',
    },
    coverAspect: 'landscape',
    tone: 'lavender',
    gallery: [
      {
        src: '/assets/audio-tecnico-pedais.webp',
        alt: { pt: 'Setup de áudio analógico e digital', en: 'Analog and digital audio setup' },
        caption: {
          pt: 'Pedal de reverb digital, amplificador e controladora sobre renda cearense.',
          en: 'Digital reverb pedal, amp and controller on Ceará crochet lace.',
        },
      },
      {
        src: '/assets/live-bateria-analog.webp',
        alt: { pt: 'Performance analógica na bateria', en: 'Analog live drum performance' },
        caption: {
          pt: 'Sessão ao vivo em registro analógico com flash.',
          en: 'Live session captured on analog flash.',
        },
      },
    ],
  },
  {
    id: 'video-feedback-crt',
    index: '10',
    category: 'visual',
    year: '2024–2026',
    location: 'Fortaleza-CE',
    title: {
      pt: 'Feedback Analógico & CRT',
      en: 'Analog Video Feedback & CRT',
    },
    subtitle: {
      pt: 'Experimentos de VJing, varredura e sinal em TV de tubo',
      en: 'VJing experiments, scanlines & CRT signal loops',
    },
    role: {
      pt: 'Videoart · VJing · Feedback analógico',
      en: 'Videoart · VJing · Analog feedback',
    },
    description: {
      pt: 'Série de registros de feedback analógico de vídeo e síntese visual capturados diretamente em monitores CRT e cabos RCA — investigando ondas cromáticas em ciano, magenta e azul elétrico.',
      en: 'Series of analog video feedback loops and visual synthesis captured directly off CRT monitors and RCA cables — investigating chromatic waves in cyan, magenta, and electric blue.',
    },
    tags: ['Videoart', 'Feedback', 'CRT TV', 'VJing'],
    cover: '/assets/video-feedback-magenta.webp',
    coverAlt: {
      pt: 'Experimento de video feedback analógico em tons de ciano, magenta e azul em tela CRT',
      en: 'Analog video feedback experiment in cyan, magenta and blue on a CRT screen',
    },
    coverAspect: 'landscape',
    tone: 'night',
    gallery: [
      {
        src: '/assets/video-feedback-magenta.webp',
        alt: { pt: 'Feedback analógico — ciano e magenta', en: 'Analog feedback — cyan and magenta' },
        caption: { pt: 'Feedback analógico em tela CRT (ciano / magenta).', en: 'Analog feedback on CRT screen (cyan / magenta).' },
      },
      {
        src: '/assets/video-feedback-blue.webp',
        alt: { pt: 'Feedback analógico — azul elétrico', en: 'Analog feedback — electric blue' },
        caption: { pt: 'Feedback analógico em azul elétrico e linhas de varredura.', en: 'Analog feedback in electric blue and scanlines.' },
      },
      {
        src: '/assets/crt-philco-leo-vjing.webp',
        alt: { pt: 'Leonardo Macêdo em transmissão RCA na TV Philco', en: 'Leonardo Macêdo live on a Philco CRT TV via RCA' },
        caption: { pt: 'Sinal de câmera analógica direto na TV Philco.', en: 'Analog camera signal straight into a Philco CRT TV.' },
      },
    ],
  },
  {
    id: 'triptico-penhasco',
    index: '11',
    category: 'visual',
    year: '2025–2026',
    location: 'Ceará',
    title: {
      pt: 'Tríptico — Silhueta, CMYK & Retícula',
      en: 'Triptych — Silhouette, CMYK & Halftone',
    },
    subtitle: {
      pt: 'Estudo serial em fotografia, separação cromática e bitmap dither',
      en: 'Serial study in photography, chromatic split & bitmap dither',
    },
    role: {
      pt: 'Fotografia · Arte digital · Glitch / Retícula',
      en: 'Photography · Digital art · Glitch / Halftone',
    },
    description: {
      pt: 'Tríptico que parte de uma fotografia original em silhueta sobre rochedo e se desdobra em separação cromática CMYK e retícula halftone em lavanda — traduzindo o processo de tradução da paisagem física em sinal digital.',
      en: 'A triptych evolving from an original cliffside silhouette photograph into a CMYK chromatic split and a lavender halftone dither — translating physical landscape into digital signal.',
    },
    tags: ['Tríptico', 'CMYK', 'Halftone', 'Arte Digital'],
    cover: '/assets/penhasco-silhueta-cmyk.webp',
    coverAlt: {
      pt: 'Silhueta sobre rochedo desdobrada em separação cromática ciano, magenta, amarelo e preto',
      en: 'Cliff silhouette split into cyan, magenta, yellow and black chromatic layers',
    },
    coverAspect: 'portrait',
    tone: 'lavender',
    gallery: [
      {
        src: '/assets/penhasco-silhueta-cmyk.webp',
        alt: { pt: 'Versão em separação cromática CMYK', en: 'CMYK chromatic separation version' },
        caption: { pt: 'Estudo 02 — Separação cromática (amarelo, magenta, preto e ciano).', en: 'Study 02 — Chromatic separation (yellow, magenta, black and cyan).' },
      },
      {
        src: '/assets/penhasco-silhueta-halftone.webp',
        alt: { pt: 'Versão em retícula halftone lavanda', en: 'Lavender halftone dither version' },
        caption: { pt: 'Estudo 03 — Retícula bitmap / halftone em lavanda.', en: 'Study 03 — Bitmap halftone dither in lavender.' },
      },
      {
        src: '/assets/penhasco-silhueta-original.webp',
        alt: { pt: 'Fotografia original da silhueta no rochedo', en: 'Original photograph of the silhouette on the cliff' },
        caption: { pt: 'Estudo 01 — Registro fotográfico original.', en: 'Study 01 — Original photographic frame.' },
      },
    ],
  },
];

export const PRESS_QUOTES = [
  {
    author: 'Leonardo Macêdo (Leon, the Wizard)',
    role: { pt: 'Artista', en: 'Artist' },
    text: {
      pt: '“Esse projeto é um conjunto de entrelaçados entre o mar e o sertão. [...] Essa junção do audiovisual com a música é onde estou no meu ápice de demonstrar meu potencial artístico.”',
      en: '“This project is an entanglement between the sea and the sertão. [...] Bringing audiovisuals together with music is where I reach the peak of my artistic expression.”',
    },
  },
  {
    author: 'Leonardo Macêdo',
    role: { pt: 'Sobre fotografia e memória', en: 'On photography & memory' },
    text: {
      pt: '“Foi um processo muito sentimental, trabalhar com imagem, fotografia, é guardar momentos de coisas eternas.”',
      en: '“It was a deeply sentimental process — working with image and photography is keeping moments of eternal things.”',
    },
  },
  {
    author: 'Neto Braga',
    role: { pt: 'Ativista ambiental · Rio Jaguaribe', en: 'Environmental activist · Jaguaribe River' },
    text: {
      pt: '“Fiquei muito feliz quando vi que a temática era o rio Jaguaribe. [...] A juventude discutindo essa artéria fluvial que hoje está morrendo. Salvar o rio Jaguaribe é salvar nós mesmos.”',
      en: '“I was so happy to see the Jaguaribe River at the heart of the piece. [...] Young artists spotlighting this river artery means saving ourselves.”',
    },
  },
];

export const TRACKS = [
  {
    id: 'entardecer-na-ruina',
    title: 'Entardecer na Ruína',
    duration: '3:25',
    genre: 'Lo-fi House · Experimental',
  },
  {
    id: 'how-you-feel',
    title: 'HOW YOU FEEL',
    duration: '3:20',
    genre: 'Lo-fi House · Analog Synth',
  },
];

export const GLITCH_PRESETS = [
  { id: 'oil', label: { pt: 'Óleo 2023', en: 'Oil 2023' }, src: '/assets/oil-on-canvas-2023.webp' },
  { id: 'fb-mag', label: { pt: 'Feedback CRT', en: 'CRT Feedback' }, src: '/assets/video-feedback-magenta.webp' },
  { id: 'fb-blue', label: { pt: 'Feedback Azul', en: 'Blue Feedback' }, src: '/assets/video-feedback-blue.webp' },
  { id: 'cliff-cmyk', label: { pt: 'Tríptico CMYK', en: 'CMYK Triptych' }, src: '/assets/penhasco-silhueta-cmyk.webp' },
  { id: 'blue', label: { pt: 'Estudo Azul', en: 'Blue Study' }, src: '/assets/pintura-oleo-azul-textura.webp' },
  { id: 'doggos', label: { pt: 'Doggos Dream', en: 'Doggos Dream' }, src: '/assets/doggos-dream-kinship-ny.webp' },
  { id: 'sea', label: { pt: 'Mar / Bio', en: 'Sea / Bio' }, src: '/assets/sea-horizon-bio.webp' },
  { id: 'leo', label: { pt: 'Retrato', en: 'Portrait' }, src: '/assets/leo-portrait-hero.webp' },
];
