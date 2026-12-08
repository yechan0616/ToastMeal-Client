import { Text } from '../Text/text.index'

import * as S from './prompt-link.styled'

type PromptLinkProps = {
  prompt: string
  action: string
  onPress: () => void
}

export function PromptLink({ prompt, action, onPress }: PromptLinkProps) {
  return (
    <S.Row>
      <Text variant='label'>{prompt}</Text>
      <S.Link onPress={onPress} accessibilityRole='link' hitSlop={12}>
        <S.Action>{action}</S.Action>
      </S.Link>
    </S.Row>
  )
}
