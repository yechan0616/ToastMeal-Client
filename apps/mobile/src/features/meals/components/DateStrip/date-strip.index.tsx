import { useTheme } from '@emotion/react'
import { useRef } from 'react'
import type { GestureResponderEvent } from 'react-native'

import {
  dayOfMonth,
  formatLongDate,
  formatWeekRange,
  formatWeekday,
  today,
  type MealWeek,
} from 'shared/lib/date'
import { Icon } from 'shared/ui/Icon/icon.index'
import { Text } from 'shared/ui/Text/text.index'

import { mealMessages } from '../../lib/messages'

import * as S from './date-strip.styled'

const SWIPE_DISTANCE = 50
const CHEVRON_SIZE = 17

type DateStripProps = {
  week: MealWeek
  selected: string
  onSelect: (day: string) => void
  onShift: (amount: number) => void
}

// Calendar-style week row: today in bold, the selected day in a filled circle.
export function DateStrip({ week, selected, onSelect, onShift }: DateStripProps) {
  const theme = useTheme()
  const startX = useRef(0)
  const current = today()

  const handleTouchStart = (event: GestureResponderEvent) => {
    startX.current = event.nativeEvent.pageX
  }

  const handleTouchEnd = (event: GestureResponderEvent) => {
    const distance = event.nativeEvent.pageX - startX.current
    if (Math.abs(distance) >= SWIPE_DISTANCE) onShift(distance < 0 ? 1 : -1)
  }

  return (
    <S.Wrapper>
      <S.Header>
        <S.Arrow
          onPress={() => onShift(-1)}
          accessibilityRole='button'
          accessibilityLabel={mealMessages.previousWeek}
        >
          <Icon name='chevron.left' size={CHEVRON_SIZE} color={theme.color.action.primary} />
        </S.Arrow>
        <Text variant='body2' tone='secondary'>
          {formatWeekRange(week)}
        </Text>
        <S.Arrow
          onPress={() => onShift(1)}
          accessibilityRole='button'
          accessibilityLabel={mealMessages.nextWeek}
        >
          <Icon name='chevron.right' size={CHEVRON_SIZE} color={theme.color.action.primary} />
        </S.Arrow>
      </S.Header>
      <S.Days onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        {week.days.map((day) => {
          const isSelected = day === selected
          const isToday = day === current
          return (
            <S.Day
              key={day}
              onPress={() => onSelect(day)}
              accessibilityRole='button'
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={
                isToday ? `${mealMessages.today} ${formatLongDate(day)}` : formatLongDate(day)
              }
            >
              <Text variant='caption' tone='secondary'>
                {formatWeekday(day)}
              </Text>
              <S.Number $isSelected={isSelected}>
                <Text
                  variant='title3'
                  weight={isSelected || isToday ? 'semibold' : 'regular'}
                  tone={isSelected ? 'inverse' : 'primary'}
                >
                  {dayOfMonth(day)}
                </Text>
              </S.Number>
            </S.Day>
          )
        })}
      </S.Days>
    </S.Wrapper>
  )
}
