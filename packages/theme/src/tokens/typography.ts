// Toast Meal type scale (Pretendard); each weight is its own font file.
const size = {
  title1: 24,
  title2: 20,
  title3: 18,
  title4: 16,
  body1: 16,
  body2: 14,
  label: 14,
  button: 14,
  caption: 12,
} as const

const lineHeight: Record<keyof typeof size, number> = {
  title1: 29,
  title2: 26,
  title3: 24,
  title4: 19,
  body1: 24,
  body2: 21,
  label: 20,
  button: 20,
  caption: 16,
}

const family = {
  regular: 'Pretendard-Regular',
  medium: 'Pretendard-Medium',
  semibold: 'Pretendard-SemiBold',
  bold: 'Pretendard-Bold',
} as const

export const font = { size, lineHeight, family } as const
