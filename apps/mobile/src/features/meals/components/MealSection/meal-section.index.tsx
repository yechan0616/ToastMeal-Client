import { useTheme } from '@emotion/react'

import type { Meal } from '@meal/api-types'

import { Icon } from 'shared/ui/Icon/icon.index'
import { Text } from 'shared/ui/Text/text.index'

import { mealMessages } from '../../lib/messages'
import { DishList } from '../DishList/dish-list.index'

import * as S from './meal-section.styled'

const CHEVRON_SIZE = 15

type MealSectionProps = {
  meal: Meal
  meta?: React.ReactNode
  onPress: () => void
}

export function MealSection({ meal, meta, onPress }: MealSectionProps) {
  const theme = useTheme()
  return (
    <S.Section onPress={onPress} accessibilityRole='button'>
      <S.Header>
        <S.Title>
          <Text variant='title3'>{mealMessages.type[meal.type]}</Text>
          <Icon
            name='chevron.right'
            size={CHEVRON_SIZE}
            color={theme.color.text.tertiary}
            weight='bold'
          />
        </S.Title>
        {meal.calories != null && (
          <Text variant='body2' tone='secondary'>
            {mealMessages.calories(meal.calories)}
          </Text>
        )}
      </S.Header>
      {meta}
      <DishList dishes={meal.dishes} />
    </S.Section>
  )
}
