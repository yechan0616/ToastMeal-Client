import type { Meal, MealType } from '@meal/api-types'

const ORDER: MealType[] = ['breakfast', 'lunch', 'dinner']

export const mealsOfDay = (meals: Meal[], day: string) =>
  meals
    .filter((meal) => meal.date === day)
    .sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type))
