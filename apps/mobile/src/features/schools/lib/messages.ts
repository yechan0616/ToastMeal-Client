import type { SchoolKind } from '@meal/api-types'

export const schoolMessages = {
  title: '학교 선택',
  placeholder: '학교 이름 (2자 이상)',
  hint: '다니는 학교 이름을 검색해 주세요.',
  empty: '검색 결과가 없어요.',
  confirm: (name: string) => `${name}로 할까요?`,
  choose: '선택',
  kind: {
    elementary: '초등학교',
    middle: '중학교',
    high: '고등학교',
    special: '특수학교',
    other: '기타',
  } satisfies Record<SchoolKind, string>,
  problem: {
    SCHOOL_QUERY_INVALID: '학교 이름을 2~30자로 입력해 주세요.',
    SCHOOL_NOT_FOUND: '학교를 찾을 수 없어요.',
  } as Record<string, string>,
} as const
