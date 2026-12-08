import { useRouter } from 'expo-router'

import { WeekMeals } from 'features/meals'
import { SchoolGate, profileMessages } from 'features/profile'
import { MealAverage } from 'features/ratings'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function MealsScreen() {
  const router = useRouter()

  return (
    <Screen hasHeader={false}>
      <SchoolGate
        reason={profileMessages.mealsNeedSchool}
        onRegister={() => router.push('/choose-school')}
      >
        {(school) => (
          <WeekMeals
            schoolId={school.id}
            schoolName={school.name}
            renderMeta={(meal, ids) => <MealAverage mealId={meal.id} ids={ids} />}
            onOpenMeal={(meal) =>
              router.push({
                pathname: '/meals/[mealId]',
                params: { mealId: meal.id, date: meal.date },
              })
            }
          />
        )}
      </SchoolGate>
    </Screen>
  )
}
