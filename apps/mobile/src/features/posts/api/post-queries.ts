import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type {
  Comment,
  CommentPage,
  EditPostRequest,
  Post,
  PostPage,
  WriteCommentRequest,
  WritePostRequest,
} from '@meal/api-types'

import { apiFetch } from 'shared/api/client'

import { postKeys } from './keys'

const PAGE_SIZE = 20

const nextPage = (last: { page: number; totalPages: number }) =>
  last.page + 1 < last.totalPages ? last.page + 1 : undefined

export function usePosts(schoolId: string) {
  return useInfiniteQuery({
    queryKey: postKeys.list(schoolId),
    queryFn: ({ pageParam }) =>
      apiFetch<PostPage>(`/api/v1/schools/${schoolId}/posts`, {
        query: { page: pageParam, size: PAGE_SIZE },
      }),
    initialPageParam: 0,
    getNextPageParam: nextPage,
  })
}

export function usePost(postId: string) {
  return useQuery({
    queryKey: postKeys.detail(postId),
    queryFn: () => apiFetch<Post>(`/api/v1/posts/${postId}`),
  })
}

export function useWritePost(schoolId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: WritePostRequest) =>
      apiFetch<Post>(`/api/v1/schools/${schoolId}/posts`, { method: 'POST', body }),
    onSuccess: (post) => {
      queryClient.setQueryData(postKeys.detail(post.id), post)
      return queryClient.invalidateQueries({ queryKey: postKeys.list(schoolId) })
    },
  })
}

export function useEditPost(postId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (body: EditPostRequest) =>
      apiFetch<Post>(`/api/v1/posts/${postId}`, { method: 'PATCH', body }),
    onSuccess: (post) => {
      queryClient.setQueryData(postKeys.detail(postId), post)
      return queryClient.invalidateQueries({ queryKey: postKeys.list(post.schoolId) })
    },
  })
}

export function useDeletePost(post: Post) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: () => apiFetch<void>(`/api/v1/posts/${post.id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: postKeys.detail(post.id) })
      return queryClient.invalidateQueries({ queryKey: postKeys.list(post.schoolId) })
    },
  })
}

export function useComments(postId: string) {
  return useInfiniteQuery({
    queryKey: postKeys.comments(postId),
    queryFn: ({ pageParam }) =>
      apiFetch<CommentPage>(`/api/v1/posts/${postId}/comments`, {
        query: { page: pageParam, size: PAGE_SIZE },
      }),
    initialPageParam: 0,
    getNextPageParam: nextPage,
  })
}

// Comment counts show on the post and in the list, so both refresh after a change.
const useRefreshComments = (postId: string) => {
  const queryClient = useQueryClient()
  return () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: postKeys.comments(postId) }),
      queryClient.invalidateQueries({ queryKey: ['posts', 'list'] }),
    ])
}

export function useWriteComment(postId: string) {
  const refresh = useRefreshComments(postId)
  return useMutation({
    mutationFn: (body: WriteCommentRequest) =>
      apiFetch<Comment>(`/api/v1/posts/${postId}/comments`, { method: 'POST', body }),
    onSuccess: refresh,
  })
}

export function useDeleteComment(postId: string) {
  const refresh = useRefreshComments(postId)
  return useMutation({
    mutationFn: (commentId: string) =>
      apiFetch<void>(`/api/v1/comments/${commentId}`, { method: 'DELETE' }),
    onSuccess: refresh,
  })
}
