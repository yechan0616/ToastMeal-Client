import { today } from 'shared/lib/date'
import { errorMessage } from 'shared/lib/messages'
import { Stars } from 'shared/ui/Stars/stars.index'
import { Text } from 'shared/ui/Text/text.index'

import { useMealStats, useMyRatings, useRateMeal } from '../../api/rating-queries'
import { ratingMessages } from '../../lib/messages'

import * as S from './meal-rating.styled'

type MealRatingProps = {
  mealId: string
  date: string
}

export function MealRating({ mealId, date }: MealRatingProps) {
  const ids = [mealId]
  const isServed = date <= today()
  const stats = useMealStats(ids).data?.[0]
  const mine = useMyRatings(ids).data?.[0]?.score ?? 0
  const rate = useRateMeal(ids)

  const note = () => {
    if (rate.error) return errorMessage(rate.error, ratingMessages.problem)
    return isServed ? ratingMessages.hint : ratingMessages.notServedYet
  }

  const handleChange = (score: number) =>
    rate.mutate({ mealId, score: score === mine ? null : score })

  return (
    <S.Block>
      <S.Header>
        <Text variant='title3'>{ratingMessages.title}</Text>
        <Text variant='body2' tone='secondary'>
          {stats && stats.count > 0
            ? ratingMessages.summary(stats.average, stats.count)
            : ratingMessages.none}
        </Text>
      </S.Header>
      <S.Stars>
        <Stars
          value={mine}
          onChange={isServed ? handleChange : undefined}
          labelOf={ratingMessages.star}
        />
      </S.Stars>
      <Text
        variant='caption'
        tone={rate.error ? 'danger' : 'secondary'}
        accessibilityRole={rate.error ? 'alert' : undefined}
      >
        {note()}
      </Text>
    </S.Block>
  )
}
