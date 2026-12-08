import { ApiError } from 'shared/api/client'

export const messages = {
  tabs: {
    meals: '급식',
    board: '게시판',
    my: '마이',
  },
  common: {
    retry: '다시 시도',
    cancel: '취소',
    done: '완료',
    edit: '수정',
    delete: '삭제',
  },
  time: {
    justNow: '방금 전',
    minutesAgo: (value: number) => `${value}분 전`,
    hoursAgo: (value: number) => `${value}시간 전`,
    yesterday: '어제',
    daysAgo: (value: number) => `${value}일 전`,
  },
  problem: {
    NETWORK_ERROR: '서버에 연결할 수 없어요. 네트워크를 확인해 주세요',
    INTERNAL_ERROR: '문제가 생겼어요. 잠시 후 다시 시도해 주세요',
    INVALID_INPUT: '입력값을 확인해 주세요',
    UNAUTHORIZED: '다시 로그인해 주세요',
    FORBIDDEN: '권한이 없어요',
    RESOURCE_NOT_FOUND: '찾을 수 없어요',
    USER_NICKNAME_INVALID: '닉네임은 1~20자로 입력해 주세요',
    USER_SCHOOL_REQUIRED: '먼저 학교를 등록해 주세요',
  } as Record<string, string>,
} as const

const FALLBACK_PROBLEM = '문제가 생겼어요. 잠시 후 다시 시도해 주세요'

export const problemMessage = (code: string, domain: Record<string, string> = {}) =>
  domain[code] ?? messages.problem[code] ?? FALLBACK_PROBLEM

export const errorCode = (error: unknown) =>
  error instanceof ApiError ? error.code : 'INTERNAL_ERROR'

export const errorMessage = (error: unknown, domain?: Record<string, string>) =>
  problemMessage(errorCode(error), domain)
