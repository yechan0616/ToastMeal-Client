import { useTheme } from '@emotion/react'

import { Stars } from 'shared/ui/Stars/stars.index'
import { Text } from 'shared/ui/Text/text.index'

import { useMealStats } from '../../api/rating-queries'
import { ratingMessages } from '../../lib/messages'

import * as S from './meal-average.styled'

type MealAverageProps = {
  mealId: string
  ids: string[]
}

export function MealAverage({ mealId, ids }: MealAverageProps) {
  const theme = useTheme()
  const { data } = useMealStats(ids)
  const stats = data?.find((item) => item.mealId === mealId)
  if (!stats || stats.count === 0) return null

  return (
    <S.Row>
      <Stars value={stats.average} size={theme.font.size.body2} labelOf={ratingMessages.average} />
      <Text variant='body2' tone='secondary'>
        {ratingMessages.summary(stats.average, stats.count)}
      </Text>
    </S.Row>
  )
}
