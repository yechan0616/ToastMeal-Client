export const ratingKeys = {
  all: ['ratings'] as const,
  stats: (ids: string[]) => ['ratings', 'stats', ...ids] as const,
  mine: (ids: string[]) => ['ratings', 'mine', ...ids] as const,
}
