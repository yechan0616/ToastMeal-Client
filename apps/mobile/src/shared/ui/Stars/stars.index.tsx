import { useTheme } from '@emotion/react'

import { Icon } from '../Icon/icon.index'

import * as S from './stars.styled'

const SCORES = [1, 2, 3, 4, 5] as const
const INPUT_STAR_SIZE = 30

type StarsProps = {
  value: number
  size?: number
  onChange?: (score: number) => void
  labelOf?: (score: number) => string
}

// Read-only when onChange is missing; each input star gets a full touch target.
export function Stars({ value, size = INPUT_STAR_SIZE, onChange, labelOf }: StarsProps) {
  const theme = useTheme()
  const rounded = Math.round(value)

  if (!onChange) {
    return (
      <S.Row accessible accessibilityLabel={labelOf?.(value)}>
        {SCORES.map((score) => (
          <Icon
            key={score}
            name={score <= rounded ? 'star.fill' : 'star'}
            size={size}
            color={score <= rounded ? theme.color.accent.star : theme.color.text.tertiary}
          />
        ))}
      </S.Row>
    )
  }

  return (
    <S.Row>
      {SCORES.map((score) => (
        <S.Star
          key={score}
          onPress={() => onChange(score)}
          accessibilityRole='button'
          accessibilityLabel={labelOf?.(score)}
          accessibilityState={{ selected: score === value }}
        >
          <Icon
            name={score <= value ? 'star.fill' : 'star'}
            size={size}
            color={score <= value ? theme.color.accent.star : theme.color.text.tertiary}
          />
        </S.Star>
      ))}
    </S.Row>
  )
}
