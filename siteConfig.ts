import type { ThemePreset } from './styles/themes';

export const siteConfig = {
  name: 'Atlanta Water Experts',
  url: 'https://www.atlantawaterexperts.com',
  phone: '770-906-2584',
  email: 'atlantawaterexperts@gmail.com',
  cityPrice: '$3,450',
  wellPrice: '$4,450',
  cityPriceMarketComparison: '[EDITABLE MARKET COMPARISON — verify before publishing]',
  license: '[LICENSE_NUMBER]',
  hours: '[HOURS]',
  theme: { preset: 'atlanta-default' as ThemePreset, mode: 'system' as 'system' | 'light' | 'dark' },
  description: 'Straightforward whole-home water treatment and reverse osmosis for Atlanta homes.',
  addressLocality: 'Atlanta',
  addressRegion: 'GA',
  postalCode: '30303'
};
