import { useLocalSearchParams, useRouter } from 'expo-router'

import { MealFacts, MealHeading, MealMenu, mealMessages, useMeal } from 'features/meals'
import { SchoolGate, profileMessages } from 'features/profile'
import { MealRating } from 'features/ratings'
import { TrayImage } from 'features/tray'
import { Screen } from 'shared/ui/Screen/screen.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'

function MealDetail({
  schoolId,
  date,
  mealId,
}: {
  schoolId: string
  date: string
  mealId: string
}) {
  const query = useMeal(schoolId, date, mealId)

  if (query.isPending) return <Loading />
  if (query.isError) return <Failure error={query.error} onRetry={() => query.refetch()} />
  if (!query.meal) return <Empty message={mealMessages.notFound} />

  return (
    <>
      <MealHeading meal={query.meal} />
      <TrayImage mealId={query.meal.id} dishes={query.meal.dishes.map((dish) => dish.name)} />
      <MealRating mealId={query.meal.id} date={query.meal.date} />
      <MealMenu meal={query.meal} />
      <MealFacts meal={query.meal} />
    </>
  )
}

export default function MealDetailScreen() {
  const router = useRouter()
  const { mealId, date } = useLocalSearchParams<{ mealId: string; date: string }>()

  return (
    <Screen>
      <SchoolGate
        reason={profileMessages.mealsNeedSchool}
        onRegister={() => router.push('/choose-school')}
      >
        {(school) => <MealDetail schoolId={school.id} date={date} mealId={mealId} />}
      </SchoolGate>
    </Screen>
  )
}
