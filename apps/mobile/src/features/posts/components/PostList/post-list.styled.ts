import styled from '@emotion/native'
import { FlatList } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

import type { PostSummary } from '@meal/api-types'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.bg.base,
}))

export const List = styled(FlatList<PostSummary>)(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.bg.base,
}))

export const Row = styled.Pressable(({ theme }) => ({
  width: '100%',
  maxWidth: theme.size.contentMax,
  alignSelf: 'center',
  gap: theme.space[1],
  paddingHorizontal: theme.space[5],
  paddingVertical: theme.space[3],
}))

export const Separator = styled.View(({ theme }) => ({
  height: 0.5,
  marginLeft: theme.space[5],
  backgroundColor: theme.color.separator,
}))
