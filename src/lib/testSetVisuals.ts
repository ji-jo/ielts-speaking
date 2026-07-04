import {
  MapPin,
  Cpu,
  GraduationCap,
  Landmark,
  Building2,
  BookOpen,
  Tv,
  PartyPopper,
  Sparkles,
  ShoppingBag,
  Palmtree,
  Users,
  Mic2,
  type LucideIcon,
} from 'lucide-react'

const KEYWORD_ICONS: [RegExp, LucideIcon][] = [
  [/historic/i, Landmark],
  [/city|impress/i, Building2],
  [/writer|author|book/i, BookOpen],
  [/commercial|tv/i, Tv],
  [/festival/i, PartyPopper],
  [/memory|childhood/i, Sparkles],
  [/shop|store/i, ShoppingBag],
  [/holiday|resort/i, Palmtree],
  [/friend/i, Users],
  [/technology/i, Cpu],
  [/education|teacher/i, GraduationCap],
  [/hometown|place|daily life/i, MapPin],
]

export function iconForTestSet(title: string): LucideIcon {
  const match = KEYWORD_ICONS.find(([re]) => re.test(title))
  return match ? match[1] : Mic2
}

const PALETTE = [
  'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-300',
  'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300',
  'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-300',
  'bg-sky-50 text-sky-600 dark:bg-sky-950/40 dark:text-sky-300',
  'bg-violet-50 text-violet-600 dark:bg-violet-950/40 dark:text-violet-300',
  'bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-300',
]

export function accentForIndex(index: number): string {
  return PALETTE[index % PALETTE.length]
}
