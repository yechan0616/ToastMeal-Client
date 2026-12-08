import { Stack } from 'expo-router'
import { useState } from 'react'
import { ActivityIndicator } from 'react-native'

import type { Post } from '@meal/api-types'

import { errorMessage, messages } from 'shared/lib/messages'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'
import { TextField } from 'shared/ui/TextField/text-field.index'

import { useEditPost, usePost, useWritePost } from '../../api/post-queries'
import { POST_LIMITS, postMessages } from '../../lib/messages'

import * as S from './post-editor.styled'

type Draft = { title: string; content: string }

type EditorFormProps = {
  initial: Draft
  isSaving: boolean
  error: Error | null
  onSave: (draft: Draft) => void
}

function EditorForm({ initial, isSaving, error, onSave }: EditorFormProps) {
  const [title, setTitle] = useState(initial.title)
  const [content, setContent] = useState(initial.content)
  const draft = { title: title.trim(), content: content.trim() }
  const canSave = draft.title.length > 0 && draft.content.length > 0 && !isSaving

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () =>
            isSaving ? (
              <ActivityIndicator />
            ) : (
              <S.HeaderButton
                onPress={() => onSave(draft)}
                disabled={!canSave}
                accessibilityRole='button'
                accessibilityState={{ disabled: !canSave }}
              >
                <Text variant='title4' tone={canSave ? 'primary' : 'tertiary'}>
                  {messages.common.done}
                </Text>
              </S.HeaderButton>
            ),
        }}
      />
      <S.Form>
        <TextField
          value={title}
          onChangeText={setTitle}
          placeholder={postMessages.titlePlaceholder}
          maxLength={POST_LIMITS.title}
          returnKeyType='next'
          autoFocus
        />
        <TextField
          value={content}
          onChangeText={setContent}
          placeholder={postMessages.contentPlaceholder}
          maxLength={POST_LIMITS.content}
          isMultiline
        />
        {error ? (
          <Text variant='body2' tone='danger' accessibilityRole='alert'>
            {errorMessage(error, postMessages.problem)}
          </Text>
        ) : null}
      </S.Form>
    </>
  )
}

type WritePostProps = {
  schoolId: string
  onDone: (post: Post) => void
}

export function WritePost({ schoolId, onDone }: WritePostProps) {
  const write = useWritePost(schoolId)
  return (
    <EditorForm
      initial={{ title: '', content: '' }}
      isSaving={write.isPending}
      error={write.error}
      onSave={(draft) => write.mutate(draft, { onSuccess: onDone })}
    />
  )
}

type EditPostProps = {
  postId: string
  onDone: () => void
}

export function EditPost({ postId, onDone }: EditPostProps) {
  const post = usePost(postId)
  const edit = useEditPost(postId)

  if (post.isPending) return <Loading />
  if (post.isError) {
    return (
      <Failure error={post.error} onRetry={() => post.refetch()} domain={postMessages.problem} />
    )
  }

  return (
    <EditorForm
      initial={{ title: post.data.title, content: post.data.content }}
      isSaving={edit.isPending}
      error={edit.error}
      onSave={(draft) => edit.mutate(draft, { onSuccess: onDone })}
    />
  )
}
