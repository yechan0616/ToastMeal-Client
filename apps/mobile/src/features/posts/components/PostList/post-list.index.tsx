import { useTheme } from '@emotion/react'
import { ActivityIndicator, RefreshControl } from 'react-native'

import type { PostSummary } from '@meal/api-types'

import { formatRelativeTime } from 'shared/lib/date'
import { screenEdges } from 'shared/ui/Screen/screen.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { usePosts } from '../../api/post-queries'
import { postMessages } from '../../lib/messages'

import * as S from './post-list.styled'

type PostListProps = {
  schoolId: string
  header: React.ReactElement
  onOpen: (post: PostSummary) => void
}

export function PostList({ schoolId, header, onOpen }: PostListProps) {
  const theme = useTheme()
  const posts = usePosts(schoolId)
  const items = posts.data?.pages.flatMap((page) => page.items) ?? []

  const renderEmpty = () => {
    if (posts.isPending) return <Loading />
    if (posts.isError) return <Failure error={posts.error} onRetry={() => posts.refetch()} />
    return <Empty message={postMessages.empty} />
  }

  return (
    <S.Wrapper edges={screenEdges(false)}>
      <S.List
        data={items}
        keyExtractor={(post) => post.id}
        contentInsetAdjustmentBehavior='automatic'
        ListHeaderComponent={header}
        ItemSeparatorComponent={S.Separator}
        ListEmptyComponent={renderEmpty}
        ListFooterComponent={posts.isFetchingNextPage ? <ActivityIndicator /> : undefined}
        onEndReached={() => {
          if (posts.hasNextPage && !posts.isFetchingNextPage) void posts.fetchNextPage()
        }}
        refreshControl={
          <RefreshControl
            refreshing={posts.isRefetching && !posts.isFetchingNextPage}
            onRefresh={() => void posts.refetch()}
            tintColor={theme.color.text.secondary}
          />
        }
        renderItem={({ item }) => (
          <S.Row onPress={() => onOpen(item)} accessibilityRole='button'>
            <Text variant='title4' numberOfLines={2}>
              {item.title}
            </Text>
            <Text variant='body2' tone='secondary' numberOfLines={1}>
              {[
                item.author.nickname,
                formatRelativeTime(item.createdAt),
                postMessages.comments(item.commentCount),
              ].join(' · ')}
            </Text>
          </S.Row>
        )}
      />
    </S.Wrapper>
  )
}
