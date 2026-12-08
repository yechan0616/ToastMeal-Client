import { useState } from 'react'

import type { Meal } from '@meal/api-types'

import { defaultMealDay, formatLongDate, mealWeekOf, shiftWeek } from 'shared/lib/date'
import { useLayout } from 'shared/lib/useLayout'
import { PageTitle } from 'shared/ui/PageTitle/page-title.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'

import { useWeekMeals } from '../../api/meal-queries'
import { mealsOfDay } from '../../lib/meal-order'
import { mealMessages } from '../../lib/messages'
import { DateStrip } from '../DateStrip/date-strip.index'
import { MealSection } from '../MealSection/meal-section.index'

import * as S from './week-meals.styled'

type WeekMealsProps = {
  schoolId: string
  schoolName: string
  renderMeta: (meal: Meal, dayMealIds: string[]) => React.ReactNode
  onOpenMeal: (meal: Meal) => void
}

export function WeekMeals({ schoolId, schoolName, renderMeta, onOpenMeal }: WeekMealsProps) {
  const { isWide } = useLayout()
  const [selected, setSelected] = useState(defaultMealDay)
  const week = mealWeekOf(selected)
  const meals = useWeekMeals(schoolId, week)

  const handleShift = (amount: number) => {
    const next = shiftWeek(week, amount)
    const weekday = week.days.indexOf(selected)
    setSelected(next.days[weekday] ?? next.start)
  }

  const renderMeals = () => {
    if (meals.isPending) return <Loading />
    if (meals.isError) {
      return (
        <Failure
          error={meals.error}
          onRetry={() => meals.refetch()}
          domain={mealMessages.problem}
        />
      )
    }
    const dayMeals = mealsOfDay(meals.data, selected)
    if (dayMeals.length === 0) return <Empty message={mealMessages.empty} />
    const ids = dayMeals.map((meal) => meal.id)
    return (
      <S.Meals $isWide={isWide}>
        {dayMeals.map((meal) => (
          <MealSection
            key={meal.id}
            meal={meal}
            meta={renderMeta(meal, ids)}
            onPress={() => onOpenMeal(meal)}
          />
        ))}
      </S.Meals>
    )
  }

  return (
    <>
      <PageTitle title={formatLongDate(selected)} subtitle={schoolName} />
      <DateStrip week={week} selected={selected} onSelect={setSelected} onShift={handleShift} />
      {renderMeals()}
    </>
  )
}
