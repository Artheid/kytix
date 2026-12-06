export type PageId = 'overview' | 'utilities' | 'ecosystem' | 'support';

export type UtilityId =
  | 'json'
  | 'color'
  | 'crypto'
  | 'encoder'
  | 'regex'
  | 'layout';

export interface UtilityDefinition {
  id: UtilityId;
  name: string;
  shortName: string;
  category: string;
  description: string;
  executionNote: string;
}

export const UTILITIES_CATALOG: UtilityDefinition[] = [
  {
    id: 'json',
    name: 'JSON Formatter & Inspector',
    shortName: 'JSON Formatter',
    category: 'Data',
    description: 'Validate, pretty-print, minify, and sort JSON payloads with exact line diagnostics and byte metrics.',
    executionNote: 'Browser parser · Zero upload',
  },
  {
    id: 'color',
    name: 'Color & Contrast Studio',
    shortName: 'Contrast Studio',
    category: 'Design',
    description: 'Convert HEX, RGB, and HSL values, inspect WCAG AA/AAA contrast ratios, and generate 11-step tonal scales.',
    executionNote: 'WCAG 2.1 math · Instant copy',
  },
  {
    id: 'crypto',
    name: 'UUID, Password & Hash Lab',
    shortName: 'Crypto & UUIDs',
    category: 'Security',
    description: 'Generate RFC-4122 v4 UUIDs, high-entropy passphrases, and SHA-256/512 digests using native Web Crypto.',
    executionNote: 'Web Crypto API · Local entropy',
  },
  {
    id: 'encoder',
    name: 'Base64, URL & JWT Decoder',
    shortName: 'Encoder & JWT',
    category: 'Encoding',
    description: 'Encode UTF-8 Base64 and URL components cleanly, or inspect JSON Web Token headers and claim timestamps.',
    executionNote: 'Offline decode · UTF-8 safe',
  },
  {
    id: 'regex',
    name: 'Regex Pattern Workbench',
    shortName: 'Regex Tester',
    category: 'Text',
    description: 'Test regular expressions with live match highlighting, capture group tables, and curated common patterns.',
    executionNote: 'Native RegExp · Real-time',
  },
  {
    id: 'layout',
    name: 'CSS Units & Aspect Ratio',
    shortName: 'Units & Ratio',
    category: 'Layout',
    description: 'Calculate px-to-rem scales, lock proportional video/image aspect ratios, and preview 8px grid tokens.',
    executionNote: 'CSS math · Tabular figures',
  },
];

export const BRAND_LINKS = {
  studio: 'Artheid Studio',
  product: 'OmniKit',
  supportUrl: 'https://support.artheid.workers.dev',
  storeUrl: 'https://pleyapp.artheid.workers.dev',
  storeName: 'Artheid Store — PleyApp',
  email: 'artheidstudio@gmail.com',
  socials: [
    { name: 'Telegram', href: 'https://t.me/artheidstudio' },
    { name: 'YouTube', href: 'https://www.youtube.com/@ArtheidStudio' },
    { name: 'GitHub', href: 'https://github.com/artheid' },
    { name: 'Instagram', href: 'https://www.instagram.com/artheid?evlk=ZzcxcGlic3hsdGRh' },
  ],
} as const;
