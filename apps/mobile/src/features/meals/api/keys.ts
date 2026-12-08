export const mealKeys = {
  week: (schoolId: string, start: string) => ['meals', schoolId, start] as const,
}
