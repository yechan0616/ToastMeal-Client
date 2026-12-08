import { useState } from 'react'
import { Alert } from 'react-native'

import type { Comment } from '@meal/api-types'

import { formatRelativeTime } from 'shared/lib/date'
import { errorMessage, messages } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'
import { TextField } from 'shared/ui/TextField/text-field.index'

import { useComments, useDeleteComment, useWriteComment } from '../../api/post-queries'
import { POST_LIMITS, postMessages } from '../../lib/messages'

import * as S from './comment-section.styled'

function CommentItem({ comment, onDelete }: { comment: Comment; onDelete: () => void }) {
  return (
    <S.Comment>
      <S.CommentHeader>
        <Text variant='caption' tone='secondary'>
          {`${comment.author.nickname} · ${formatRelativeTime(comment.createdAt)}`}
        </Text>
        {comment.isMine && (
          <S.Delete onPress={onDelete} accessibilityRole='button'>
            <Text variant='caption' tone='danger'>
              {messages.common.delete}
            </Text>
          </S.Delete>
        )}
      </S.CommentHeader>
      <Text>{comment.content}</Text>
    </S.Comment>
  )
}

export function CommentSection({ postId }: { postId: string }) {
  const comments = useComments(postId)
  const write = useWriteComment(postId)
  const remove = useDeleteComment(postId)
  const [draft, setDraft] = useState('')

  const items = comments.data?.pages.flatMap((page) => page.items) ?? []
  const content = draft.trim()
  const error = write.error ?? remove.error

  const handleSend = () => {
    if (!content || write.isPending) return
    write.mutate({ content }, { onSuccess: () => setDraft('') })
  }

  const handleDelete = (comment: Comment) =>
    Alert.alert(postMessages.deleteCommentTitle, undefined, [
      { text: messages.common.cancel, style: 'cancel' },
      {
        text: messages.common.delete,
        style: 'destructive',
        onPress: () => remove.mutate(comment.id),
      },
    ])

  const renderComments = () => {
    if (comments.isPending) return <Loading />
    if (comments.isError) {
      return <Failure error={comments.error} onRetry={() => comments.refetch()} />
    }
    if (items.length === 0) return <Empty message={postMessages.noComments} />
    return items.map((comment) => (
      <CommentItem key={comment.id} comment={comment} onDelete={() => handleDelete(comment)} />
    ))
  }

  return (
    <S.Section>
      <Text variant='title3' accessibilityRole='header'>
        {postMessages.commentSection}
      </Text>
      {renderComments()}
      {comments.hasNextPage && (
        <Button
          label={postMessages.moreComments}
          variant='chip'
          onPress={() => void comments.fetchNextPage()}
          isLoading={comments.isFetchingNextPage}
        />
      )}
      <S.Composer>
        <S.Input>
          <TextField
            value={draft}
            onChangeText={setDraft}
            placeholder={postMessages.commentPlaceholder}
            maxLength={POST_LIMITS.comment}
            returnKeyType='send'
            onSubmitEditing={handleSend}
            submitBehavior='submit'
          />
        </S.Input>
        <Button
          variant='chip'
          label={postMessages.send}
          onPress={handleSend}
          isDisabled={!content}
          isLoading={write.isPending}
        />
      </S.Composer>
      {error ? (
        <Text variant='caption' tone='danger' accessibilityRole='alert'>
          {errorMessage(error, postMessages.problem)}
        </Text>
      ) : null}
    </S.Section>
  )
}
