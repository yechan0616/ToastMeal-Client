export const space = {
  0: 0,
  0.5: 2,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  15: 60,
} as const

export const radius = {
  chip: 8,
  cta: 12,
  media: 12,
  full: 9999,
} as const

export const size = {
  touch: 44,
  cta: 52,
  input: 52,
  row: 52,
  dateTile: 40,
  underline: 2,
  readable: 520,
  contentMax: 1040,
} as const

export const shadow = {
  toast: { radius: 10, offsetY: 0, elevation: 6 },
} as const

export const breakpoint = {
  wide: 600,
} as const
