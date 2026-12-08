import { useTheme } from '@emotion/react'
import { Stack } from 'expo-router'
import { Alert } from 'react-native'

import type { Post } from '@meal/api-types'

import { formatRelativeTime } from 'shared/lib/date'
import { errorMessage, messages } from 'shared/lib/messages'
import { Icon } from 'shared/ui/Icon/icon.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useDeletePost, usePost } from '../../api/post-queries'
import { postMessages } from '../../lib/messages'
import { CommentSection } from '../CommentSection/comment-section.index'

import * as S from './post-detail.styled'

const MENU_ICON_SIZE = 22

type PostDetailProps = {
  postId: string
  onEdit: () => void
  onDeleted: () => void
}

function PostMenu({ post, onEdit, onDeleted }: { post: Post } & Omit<PostDetailProps, 'postId'>) {
  const theme = useTheme()
  const remove = useDeletePost(post)

  const handleDelete = () =>
    Alert.alert(postMessages.deleteTitle, undefined, [
      { text: messages.common.cancel, style: 'cancel' },
      {
        text: messages.common.delete,
        style: 'destructive',
        onPress: () =>
          remove.mutate(undefined, {
            onSuccess: onDeleted,
            onError: (error) => Alert.alert(errorMessage(error, postMessages.problem)),
          }),
      },
    ])

  const handlePress = () =>
    Alert.alert(postMessages.menu, undefined, [
      { text: messages.common.edit, onPress: onEdit },
      { text: messages.common.delete, style: 'destructive', onPress: handleDelete },
      { text: messages.common.cancel, style: 'cancel' },
    ])

  return (
    <S.MenuButton
      onPress={handlePress}
      accessibilityRole='button'
      accessibilityLabel={postMessages.menu}
    >
      <Icon name='ellipsis.circle' size={MENU_ICON_SIZE} color={theme.color.text.primary} />
    </S.MenuButton>
  )
}

export function PostDetail({ postId, onEdit, onDeleted }: PostDetailProps) {
  const post = usePost(postId)

  if (post.isPending) return <Loading />
  if (post.isError) {
    return (
      <Failure error={post.error} onRetry={() => post.refetch()} domain={postMessages.problem} />
    )
  }

  const { data } = post
  const isEdited = data.updatedAt !== data.createdAt

  return (
    <>
      {data.isMine && (
        <Stack.Screen
          options={{
            headerRight: () => <PostMenu post={data} onEdit={onEdit} onDeleted={onDeleted} />,
          }}
        />
      )}
      <S.Article>
        <Text variant='title2' accessibilityRole='header'>
          {data.title}
        </Text>
        <Text variant='caption' tone='secondary'>
          {[
            data.author.nickname,
            formatRelativeTime(data.createdAt),
            postMessages.views(data.viewCount),
            isEdited ? postMessages.edited : null,
          ]
            .filter(Boolean)
            .join(' · ')}
        </Text>
        <S.Body>
          <Text selectable>{data.content}</Text>
        </S.Body>
      </S.Article>
      <S.Divider />
      <CommentSection postId={postId} />
    </>
  )
}
