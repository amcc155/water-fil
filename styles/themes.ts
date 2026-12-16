export const themePresets = ['atlanta-default', 'forest', 'sunset', 'mono'] as const;
export type ThemePreset = (typeof themePresets)[number];
