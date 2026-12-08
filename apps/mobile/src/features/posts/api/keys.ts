export const postKeys = {
  list: (schoolId: string) => ['posts', 'list', schoolId] as const,
  detail: (postId: string) => ['posts', 'detail', postId] as const,
  comments: (postId: string) => ['posts', 'comments', postId] as const,
}
