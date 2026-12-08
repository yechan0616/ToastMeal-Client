import type { Dish } from '@meal/api-types'

import { Text } from 'shared/ui/Text/text.index'

import { allergenNames } from '../../lib/allergens'

import * as S from './dish-list.styled'

export function DishList({ dishes }: { dishes: Dish[] }) {
  return (
    <S.List>
      {dishes.map((dish, index) => {
        const allergens = allergenNames(dish.allergens)
        return (
          <S.Dish key={`${dish.name}-${index}`}>
            <Text>{dish.name}</Text>
            {allergens.length > 0 && (
              <Text variant='caption' tone='tertiary'>
                {allergens.join(' · ')}
              </Text>
            )}
          </S.Dish>
        )
      })}
    </S.List>
  )
}
