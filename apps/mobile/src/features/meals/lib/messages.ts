import type { MealType } from '@meal/api-types'

const calories = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 })

export const mealMessages = {
  type: {
    breakfast: '조식',
    lunch: '중식',
    dinner: '석식',
  } satisfies Record<MealType, string>,
  empty: '급식 정보가 없어요.',
  notFound: '급식을 찾을 수 없어요.',
  calories: (value: number) => `${calories.format(value)} kcal`,
  previousWeek: '이전 주',
  nextWeek: '다음 주',
  today: '오늘',
  dishes: '메뉴',
  nutrition: '영양 정보',
  origin: '원산지',
  showMore: '보기',
  showLess: '접기',
  problem: {
    MEAL_PROVIDER_UNAVAILABLE: '급식 정보를 잠시 가져올 수 없어요. 잠시 후 다시 시도해 주세요.',
    MEAL_RANGE_TOO_LONG: '한 번에 31일까지만 볼 수 있어요.',
  } as Record<string, string>,
} as const
