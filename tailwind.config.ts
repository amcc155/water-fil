import type { Config } from 'tailwindcss';

const semanticTokens = [
  'primary', 'primary-hover', 'primary-contrast', 'secondary', 'secondary-hover', 'secondary-contrast', 'accent', 'accent-hover', 'accent-contrast',
  'bg', 'bg-alt', 'surface', 'surface-raised', 'overlay', 'text', 'text-muted', 'text-inverse', 'link', 'link-hover',
  'border', 'border-strong', 'focus-ring', 'success', 'warning', 'danger', 'info',
  'hardness-soft', 'hardness-slightly-hard', 'hardness-hard', 'hardness-very-hard', 'hardness-extreme'
];
const colors = Object.fromEntries(semanticTokens.map((token) => [token, `rgb(var(--color-${token}) / <alpha-value>)`]));

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: { extend: { colors, backgroundImage: { hero: 'var(--gradient-hero)', cta: 'var(--gradient-cta)' }, fontFamily: { heading: ['var(--font-heading)'], body: ['var(--font-body)'] }, boxShadow: { soft: '0 18px 50px rgb(var(--shadow-color) / 0.12)', card: '0 10px 32px rgb(var(--shadow-color) / 0.08)' }, borderRadius: { '4xl': '2rem' } } },
  plugins: []
};
export default config;
