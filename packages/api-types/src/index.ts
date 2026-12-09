import type { components } from './schema'

type Schemas = components['schemas']

export type School = Schemas['SchoolResponse']
export type SchoolKind = School['kind']
export type User = Schemas['UserResponse']
export type UserSession = Schemas['SessionResponse']

export type Meal = Schemas['MealResponse']
export type MealType = Meal['type']
export type Dish = Schemas['Dish']
export type MealFact = Schemas['MealFact']
export type MealRatingStats = Schemas['MealRatingStatsResponse']
export type MyRating = Schemas['MyRatingResponse']
export type TrayImage = Schemas['TrayImageResponse']

export type Author = Schemas['AuthorResponse']
export type Post = Schemas['PostResponse']
export type PostSummary = Schemas['PostSummaryResponse']
export type PostPage = Schemas['PageResponsePostSummaryResponse']
export type Comment = Schemas['CommentResponse']
export type CommentPage = Schemas['PageResponseCommentResponse']

export type SignUpRequest = Schemas['SignUpRequest']
export type SignInRequest = Schemas['SignInRequest']
export type SendEmailCodeRequest = Schemas['SendEmailCodeRequest']
export type VerifyEmailCodeRequest = Schemas['VerifyEmailCodeRequest']
export type ResetPasswordRequest = Schemas['ResetPasswordRequest']
export type EmailCodePurpose = SendEmailCodeRequest['purpose']
export type UpdateMeRequest = Schemas['UpdateMeRequest']
export type ChooseSchoolRequest = Schemas['ChooseSchoolRequest']
export type ChangePasswordRequest = Schemas['ChangePasswordRequest']
export type DeleteAccountRequest = Schemas['DeleteAccountRequest']
export type RateMealRequest = Schemas['RateMealRequest']
export type WritePostRequest = Schemas['WritePostRequest']
export type EditPostRequest = Schemas['EditPostRequest']
export type WriteCommentRequest = Schemas['WriteCommentRequest']

export type Problem = {
  type?: string
  title?: string
  status: number
  detail?: string
  instance?: string
  code: string
  timestamp?: string
  errors?: { field: string; reason: string }[]
}

export type { components, paths } from './schema'
