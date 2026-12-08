import { useState } from 'react'

import type { Meal, MealFact } from '@meal/api-types'

import { formatLongDate } from 'shared/lib/date'
import { ListRow, ListSection } from 'shared/ui/List/list.index'
import { Text } from 'shared/ui/Text/text.index'

import { mealMessages } from '../../lib/messages'
import { DishList } from '../DishList/dish-list.index'

import * as S from './meal-detail.styled'

export function MealHeading({ meal }: { meal: Meal }) {
  return (
    <S.Heading>
      <Text variant='body2' tone='secondary'>
        {formatLongDate(meal.date)}
      </Text>
      <Text variant='title2' accessibilityRole='header'>
        {mealMessages.type[meal.type]}
      </Text>
    </S.Heading>
  )
}

export function MealMenu({ meal }: { meal: Meal }) {
  return (
    <S.Block>
      <S.BlockHeader>
        <Text variant='title3'>{mealMessages.dishes}</Text>
        {meal.calories != null && (
          <Text variant='body2' tone='secondary'>
            {mealMessages.calories(meal.calories)}
          </Text>
        )}
      </S.BlockHeader>
      <DishList dishes={meal.dishes} />
    </S.Block>
  )
}

function FactSection({ title, facts }: { title: string; facts: MealFact[] }) {
  const [isOpen, setIsOpen] = useState(false)
  if (facts.length === 0) return null

  return (
    <ListSection>
      <ListRow
        title={title}
        detail={isOpen ? mealMessages.showLess : mealMessages.showMore}
        onPress={() => setIsOpen((open) => !open)}
      />
      {isOpen
        ? facts.map((fact) => (
            <ListRow key={fact.label} title={fact.label} detail={fact.value} tone='secondary' />
          ))
        : null}
    </ListSection>
  )
}

export function MealFacts({ meal }: { meal: Meal }) {
  return (
    <>
      <FactSection title={mealMessages.nutrition} facts={meal.nutrition} />
      <FactSection title={mealMessages.origin} facts={meal.origin} />
    </>
  )
}
