const count = new Intl.NumberFormat('ko-KR')

export const postMessages = {
  title: '우리 학교',
  write: '글쓰기',
  edit: '글 수정',
  empty: '아직 글이 없어요. 첫 글을 남겨 보세요.',
  notFound: '글을 찾을 수 없어요.',
  menu: '글 메뉴',
  views: (value: number) => `조회 ${count.format(value)}`,
  comments: (value: number) => `댓글 ${count.format(value)}`,
  edited: '수정됨',
  deleteTitle: '글을 삭제할까요?',
  deleteCommentTitle: '댓글을 삭제할까요?',
  titlePlaceholder: '제목',
  contentPlaceholder: '내용을 입력해 주세요.',
  commentSection: '댓글',
  noComments: '첫 댓글을 남겨 보세요.',
  commentPlaceholder: '댓글을 입력해 주세요.',
  send: '등록',
  moreComments: '댓글 더 보기',
  problem: {
    INVALID_INPUT: '제목은 60자, 본문은 2000자, 댓글은 500자까지 쓸 수 있어요.',
    POST_NOT_FOUND: '삭제된 글이에요.',
    POST_FORBIDDEN: '내가 쓴 글만 바꿀 수 있어요.',
    POST_SCHOOL_MISMATCH: '우리 학교 게시판에만 글을 쓸 수 있어요.',
    COMMENT_NOT_FOUND: '삭제된 댓글이에요.',
    COMMENT_FORBIDDEN: '내가 쓴 댓글만 바꿀 수 있어요.',
  } as Record<string, string>,
} as const

export const POST_LIMITS = { title: 60, content: 2000, comment: 500 } as const
