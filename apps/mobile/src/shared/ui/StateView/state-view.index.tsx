import { ActivityIndicator } from 'react-native'

import { errorMessage, messages } from 'shared/lib/messages'

import { Button } from '../Button/button.index'
import { Text } from '../Text/text.index'

import * as S from './state-view.styled'

export function Loading() {
  return (
    <S.Wrapper>
      <ActivityIndicator />
    </S.Wrapper>
  )
}

export function Empty({ message }: { message: string }) {
  return (
    <S.Wrapper>
      <Text variant='body2' tone='tertiary' isCentered>
        {message}
      </Text>
    </S.Wrapper>
  )
}

type FailureProps = {
  error: Error
  onRetry: () => void
  domain?: Record<string, string>
}

export function Failure({ error, onRetry, domain }: FailureProps) {
  return (
    <S.Wrapper>
      <Text variant='body2' tone='secondary' isCentered>
        {errorMessage(error, domain)}
      </Text>
      <Button label={messages.common.retry} variant='chip' onPress={onRetry} />
    </S.Wrapper>
  )
}
