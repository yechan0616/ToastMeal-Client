const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PASSWORD_MIN = 8
const PASSWORD_MAX = 64
const NICKNAME_MAX = 20
const CODE_LENGTH = 6

export const limits = {
  password: PASSWORD_MAX,
  nickname: NICKNAME_MAX,
  code: CODE_LENGTH,
} as const

export const isEmail = (value: string) => EMAIL.test(value.trim())

export const isPassword = (value: string) =>
  value.length >= PASSWORD_MIN && value.length <= PASSWORD_MAX

export const isNickname = (value: string) => {
  const trimmed = value.trim()
  return trimmed.length > 0 && trimmed.length <= NICKNAME_MAX
}

export const isCode = (value: string) => new RegExp(`^\\d{${CODE_LENGTH}}$`).test(value)
