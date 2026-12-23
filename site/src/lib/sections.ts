export const SECTIONS = ['hero', 'features', 'pricing', 'testimonials', 'process', 'cta', 'footer', 'portfolio', 'crud', 'nav', 'story', 'gallery', 'faq', 'contact', 'team', 'about'] as const;
export type Section = (typeof SECTIONS)[number];
export const SECTION_NAMES: Record<Section, string> = {
  hero: 'Hero',
  features: 'Features',
  pricing: 'Pricing',
  testimonials: 'Testimonials',
  process: 'Process',
  cta: 'Call to action',
  footer: 'Footer',
  portfolio: 'Portfolio',
  crud: 'CRUD',
  nav: 'Navigation',
  story: 'Scroll story',
  gallery: 'Gallery',
  faq: 'FAQ',
  contact: 'Contact',
  team: 'Team',
  about: 'About me',
};

// Visual style of a design; definitions live in PRINCIPLES.md (Styles).
export const STYLES = ['clean', 'professional', 'technical', 'editorial', 'handmade', 'bold', 'atmospheric', 'playful', 'refined', 'organic', 'atacama', 'matorral', 'valdivian', 'patagonian', 'glass', 'canvas', 'ascii', 'pixel', 'retro'] as const;
export type Style = (typeof STYLES)[number];
export const STYLE_NAMES: Record<Style, string> = {
  clean: 'Clean',
  professional: 'Professional',
  technical: 'Technical',
  editorial: 'Editorial',
  handmade: 'Handmade',
  bold: 'Bold',
  atmospheric: 'Atmospheric',
  playful: 'Playful',
  refined: 'Refined',
  organic: 'Organic',
  atacama: 'Atacama (north Chile)',
  matorral: 'Matorral (central Chile)',
  valdivian: 'Valdivian (south Chile)',
  patagonian: 'Patagonian (far south Chile)',
  glass: 'Liquid glass',
  canvas: 'Living canvas',
  ascii: 'ASCII',
  pixel: 'Lit pixel art',
  retro: 'Retro gamer',
};
