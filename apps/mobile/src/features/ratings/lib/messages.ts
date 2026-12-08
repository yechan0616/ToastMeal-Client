const average = new Intl.NumberFormat('ko-KR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

export const ratingMessages = {
  title: '별점',
  summary: (value: number, count: number) => `${average.format(value)} · ${count}명`,
  none: '아직 별점이 없어요',
  hint: '먹어 봤다면 별점을 남겨 주세요. 같은 별을 다시 누르면 취소돼요.',
  notServedYet: '급식 날짜부터 별점을 줄 수 있어요.',
  star: (score: number) => `${score}점`,
  average: (value: number) => `평균 ${average.format(value)}점`,
  problem: {
    RATING_NOT_SERVED_YET: '급식 날짜부터 별점을 줄 수 있어요.',
    RATING_SCHOOL_MISMATCH: '우리 학교 급식에만 별점을 줄 수 있어요.',
    MEAL_NOT_FOUND: '급식을 찾을 수 없어요.',
  } as Record<string, string>,
} as const
