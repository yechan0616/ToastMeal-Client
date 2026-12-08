import { mealWeekOf } from 'shared/lib/date'

import { useWeekMeals } from '../api/meal-queries'

// No single-meal endpoint: the detail screen reads its meal from the cached week.
export function useMeal(schoolId: string, date: string, mealId: string) {
  const query = useWeekMeals(schoolId, mealWeekOf(date))
  return { ...query, meal: query.data?.find((meal) => meal.id === mealId) }
}
