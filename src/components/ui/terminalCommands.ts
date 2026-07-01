import type { Flavor } from '../../context/themeTypes'
import { getProjectById } from '../../data/projects'

type CommandHandler = (args: string[]) => string[] | Promise<string[]>

const kaliLogo = [
  '0~~   0~~                    0~~',
  '0~~   0~~   0~~              0~~',
  '0~~0~~      0~~   0~~   0~~  0~~',
  '0~~   0~~   0~~   0~~   0~~  0~~',
  '0~~   0~~   0~~~~~~0    0~~  0~~',
  '',
  '0~~             0~~        0~~      0~~',
  '0~~        0~~  0~0~       0~~      0~~',
  '0~~        0~~  0~ 0~      0~~0~~0~~0~~',
  '0~~        0~~  0~~0~      0~~      0~~',
  '0~~~~~~0   0~~  0~~0~~     0~~      0~~',
]

export function createCommands(setTheme: (t: Flavor) => void, currentTheme: Flavor) {
  const commands: Record<string, CommandHandler> = {
    help: () => [
      '┌─ available commands ──────────────┐',
      '│ help      → show this list        │',
      '│ about     → who am i              │',
      '│ fetch     → neofetch output       │',
      '│ projects  → open projects section │',
      '│ project   → project <id>          │',
      '│ contact   → get in touch          │',
      '│ theme     → theme set latte|mocha │',
      '│ clear     → wipe terminal         │',
      '└───────────────────────────────────┘',
    ],

    about: () => [
      'name    → Faisal Khan',
      'role    → AI systems engineer',
      'focus   → automation + distributed ML',
      'stack   → LangGraph · FastAPI · PyTorch',
      'os      → Kali Linux',
    ],

    fetch: () => [
      '',
      ...kaliLogo,
      '',
      '┌───────────────────────────────────┐',
      '│  faisal@kali                      │',
      '├───────────────────────────────────┤',
      `│  theme   → mocha                  │`,
      '│  os      → Kali Linux             │',
      '│  wm      → i3                     │',
      '│  shell   → zsh + starship         │',
      '│  editor  → nvim                   │',
      '│  term    → kitty                  │',
      '│  uptime  → ∞                      │',
      '└───────────────────────────────────┘',
    ],

    // 👉 triggers frontend scroll instead of just printing text
    projects: () => ['__SCROLL_TO__#projects'],

    project: (args: string[]) => {
      const id = args[0]
      if (!id) return ['usage: project <id>']
      const p = getProjectById(id)
      if (!p) return [`project not found: ${id}`]

      const out: string[] = []
      out.push(`title  → ${p.title}`)
      out.push(`desc   → ${p.description}`)

      if (p.github) out.push(`__LINK__${p.github}`)
      if (p.live) out.push(`__LINK__${p.live}`)

      return out
    },

    theme: (args: string[]) => {
      if (args[0] === 'set') {
        const t = args[1]
        if (t === 'latte' || t === 'mocha') {
          setTheme(t)
          return [`theme → switched to ${t}`]
        }
        return ['usage: theme set latte|mocha']
      }
      return [`current theme → ${currentTheme}`]
    },

    clear: () => ['__clear__'],

    // 👉 clean mail trigger (renderer should convert this to window.location.href)
    contact: () => [
      '__MAILTO__mailto:faisaldev24@gmail.com?subject=Hello%20Faisal'
    ],
  }

  return commands
}

export function parseInput(input: string) {
  const parts = input.trim().split(/\s+/)
  const name = parts.shift()?.toLowerCase() || ''
  return { name, args: parts }
}
