import { messages } from './messages'

const DAY_MS = 86_400_000
const DAYS_IN_WEEK = 7
const SCHOOL_DAYS = 5
const SATURDAY = 6
const SUNDAY = 0
const MINUTE_S = 60
const HOUR_S = 3_600
const DAY_S = 86_400
const RELATIVE_DAYS_MAX = 7

const seoulDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

const pad = (value: number) => String(value).padStart(2, '0')

// Day strings are calendar dates; UTC midnight keeps arithmetic free of the device time zone.
const toDate = (day: string) => new Date(`${day}T00:00:00Z`)

const toDay = (date: Date) =>
  `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`

export const today = () => seoulDay.format(new Date())

export const addDays = (day: string, amount: number) =>
  toDay(new Date(toDate(day).getTime() + amount * DAY_MS))

export const dayOfMonth = (day: string) => toDate(day).getUTCDate()

export type MealWeek = { start: string; end: string; days: string[] }

const mondayOf = (day: string) => {
  const weekday = toDate(day).getUTCDay()
  if (weekday === SATURDAY) return addDays(day, 2)
  if (weekday === SUNDAY) return addDays(day, 1)
  return addDays(day, 1 - weekday)
}

// Monday to Friday; on a weekend the coming week, as in the original app.
export const mealWeekOf = (day = today()): MealWeek => {
  const start = mondayOf(day)
  const days = Array.from({ length: SCHOOL_DAYS }, (_, index) => addDays(start, index))
  return { start, end: addDays(start, SCHOOL_DAYS - 1), days }
}

export const shiftWeek = (week: MealWeek, amount: number) =>
  mealWeekOf(addDays(week.start, amount * DAYS_IN_WEEK))

export const defaultMealDay = (day = today()) => {
  const week = mealWeekOf(day)
  return week.days.includes(day) ? day : week.start
}

const weekdayShort = new Intl.DateTimeFormat('ko-KR', { timeZone: 'UTC', weekday: 'short' })

export const formatWeekday = (day: string) => weekdayShort.format(toDate(day))

const longDay = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'UTC',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
})

export const formatLongDate = (day: string) => longDay.format(toDate(day))

const shortDay = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'UTC',
  month: 'long',
  day: 'numeric',
})

export const formatWeekRange = (week: MealWeek) =>
  `${shortDay.format(toDate(week.start))} – ${shortDay.format(toDate(week.end))}`

const seoulDate = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
})

// Hermes has no Intl.RelativeTimeFormat, so the few relative phrases come from the dictionary.
export const formatRelativeTime = (iso: string) => {
  const seconds = Math.round((Date.now() - new Date(iso).getTime()) / 1000)
  if (seconds < MINUTE_S) return messages.time.justNow
  if (seconds < HOUR_S) return messages.time.minutesAgo(Math.floor(seconds / MINUTE_S))
  if (seconds < DAY_S) return messages.time.hoursAgo(Math.floor(seconds / HOUR_S))
  const days = Math.floor(seconds / DAY_S)
  if (days === 1) return messages.time.yesterday
  if (days < RELATIVE_DAYS_MAX) return messages.time.daysAgo(days)
  return seoulDate.format(new Date(iso))
}
