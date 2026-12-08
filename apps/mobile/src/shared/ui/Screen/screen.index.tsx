import { Platform } from 'react-native'
import type { Edge } from 'react-native-safe-area-context'

import * as S from './screen.styled'

type ScreenProps = {
  children: React.ReactNode
  hasHeader?: boolean
}

// iOS insets the scroll view for the status bar, header and tab bar itself; Android needs the top edge.
export const screenEdges = (hasHeader: boolean): Edge[] =>
  Platform.OS === 'android' && !hasHeader ? ['top', 'left', 'right'] : ['left', 'right']

export function Screen({ children, hasHeader = true }: ScreenProps) {
  return (
    <S.Wrapper edges={screenEdges(hasHeader)}>
      <S.Scroll
        contentInsetAdjustmentBehavior='automatic'
        alwaysBounceVertical={false}
        keyboardShouldPersistTaps='handled'
        automaticallyAdjustKeyboardInsets
      >
        <S.Content>{children}</S.Content>
      </S.Scroll>
    </S.Wrapper>
  )
}
