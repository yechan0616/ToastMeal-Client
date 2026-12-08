import { Platform } from 'react-native'

import { Button } from '../Button/button.index'
import { Text } from '../Text/text.index'

import * as S from './form-screen.styled'

type FormScreenProps = {
  title: string
  subtitle?: string
  children: React.ReactNode
  extra?: React.ReactNode
  hasHeader?: boolean
  cta: {
    label: string
    onPress: () => void
    isDisabled?: boolean
    isLoading?: boolean
  }
}

const KEYBOARD_BEHAVIOR = Platform.OS === 'ios' ? 'padding' : 'height'

// Title and fields scroll; the extra link and the CTA stay above the keyboard.
export function FormScreen({
  title,
  subtitle,
  children,
  extra,
  hasHeader = false,
  cta,
}: FormScreenProps) {
  return (
    <S.Wrapper edges={hasHeader ? ['bottom', 'left', 'right'] : ['top', 'bottom', 'left', 'right']}>
      <S.Keyboard behavior={KEYBOARD_BEHAVIOR}>
        <S.Scroll alwaysBounceVertical={false} keyboardShouldPersistTaps='handled'>
          <S.Content $hasHeader={hasHeader}>
            <S.Title>
              <Text variant='title1' accessibilityRole='header'>
                {title}
              </Text>
              {subtitle ? (
                <Text variant='title4' tone='secondary'>
                  {subtitle}
                </Text>
              ) : null}
            </S.Title>
            {children}
          </S.Content>
        </S.Scroll>
        <S.Bottom>
          {extra}
          <Button
            label={cta.label}
            onPress={cta.onPress}
            isDisabled={cta.isDisabled}
            isLoading={cta.isLoading}
          />
        </S.Bottom>
      </S.Keyboard>
    </S.Wrapper>
  )
}
