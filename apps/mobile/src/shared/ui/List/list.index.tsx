import { useTheme } from '@emotion/react'
import { Children, Fragment, isValidElement } from 'react'

import { Icon } from '../Icon/icon.index'
import { Text } from '../Text/text.index'

import * as S from './list.styled'

type ListSectionProps = {
  header?: string
  footer?: string
  children: React.ReactNode
}

export function ListSection({ header, footer, children }: ListSectionProps) {
  const rows = Children.toArray(children).filter(isValidElement)
  return (
    <S.Section>
      {header && (
        <Text variant='label' tone='secondary' accessibilityRole='header'>
          {header}
        </Text>
      )}
      <S.Group>
        {rows.map((row, index) => (
          <Fragment key={row.key ?? index}>
            {index > 0 && <S.Separator />}
            {row}
          </Fragment>
        ))}
      </S.Group>
      {footer && (
        <Text variant='caption' tone='secondary'>
          {footer}
        </Text>
      )}
    </S.Section>
  )
}

type ListRowProps = {
  title: string
  subtitle?: string | null
  note?: string | null
  detail?: string | null
  trailing?: React.ReactNode
  hasChevron?: boolean
  tone?: 'primary' | 'secondary' | 'danger'
  onPress?: () => void
  accessibilityLabel?: string
}

const CHEVRON_SIZE = 13

export function ListRow({
  title,
  subtitle,
  note,
  detail,
  trailing,
  hasChevron = false,
  tone = 'primary',
  onPress,
  accessibilityLabel,
}: ListRowProps) {
  const theme = useTheme()
  return (
    <S.Row
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={accessibilityLabel}
    >
      <S.Body>
        <Text tone={tone}>{title}</Text>
        {subtitle ? (
          <Text variant='body2' tone='secondary' numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
        {note ? (
          <Text variant='caption' tone='tertiary' numberOfLines={2}>
            {note}
          </Text>
        ) : null}
      </S.Body>
      {detail ? (
        <Text variant='body2' tone='secondary'>
          {detail}
        </Text>
      ) : null}
      {trailing}
      {hasChevron && (
        <Icon
          name='chevron.right'
          size={CHEVRON_SIZE}
          color={theme.color.text.tertiary}
          weight='semibold'
        />
      )}
    </S.Row>
  )
}
