export const PASSWORD_MIN = 8
export const PASSWORD_MAX = 64

export const isNewPassword = (value: string) =>
  value.length >= PASSWORD_MIN && value.length <= PASSWORD_MAX
