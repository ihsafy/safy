export const defaultThemeId = 'midnight'

export const themeGroups = [
  {
    label: 'Dark Themes',
    themes: [
      { id: 'midnight', name: 'Midnight Minimal', mode: 'dark' },
      { id: 'deep-ocean', name: 'Deep Ocean', mode: 'dark' },
      { id: 'aurora-purple', name: 'Aurora Purple', mode: 'dark' },
      { id: 'graphite-green', name: 'Graphite Green', mode: 'dark' },
      { id: 'cyber-blue', name: 'Cyber Blue', mode: 'dark' },
      { id: 'forest-night', name: 'Forest Night', mode: 'dark' },
    ],
  },
  {
    label: 'Light Themes',
    themes: [
      { id: 'swiss-light', name: 'Swiss Light', mode: 'light' },
      { id: 'warm-editorial', name: 'Warm Editorial', mode: 'light' },
      { id: 'arctic-frost', name: 'Arctic Frost', mode: 'light' },
      { id: 'paper-ink', name: 'Paper & Ink', mode: 'light' },
    ],
  },
]

export const themes = themeGroups.flatMap((group) =>
  group.themes.map((theme) => ({ ...theme, group: group.label })),
)

export function findTheme(id) {
  return themes.find((theme) => theme.id === id)
}
