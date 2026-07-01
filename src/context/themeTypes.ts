export type Flavor = 'latte' | 'mocha'
export type Accent =
  | 'rosewater'
  | 'flamingo'
  | 'pink'
  | 'mauve'
  | 'red'
  | 'maroon'
  | 'peach'
  | 'yellow'
  | 'green'
  | 'teal'
  | 'sky'
  | 'sapphire'
  | 'blue'
  | 'lavender'

export interface ThemeContextType {
  theme: Flavor
  accent: Accent
  setTheme: (theme: Flavor) => void
  setAccent: (accent: Accent) => void
}
