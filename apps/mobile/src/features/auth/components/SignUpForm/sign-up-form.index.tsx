import { useRouter } from 'expo-router'
import { useRef, useState } from 'react'

import { errorCode, errorMessage } from 'shared/lib/messages'
import { FormScreen } from 'shared/ui/FormScreen/form-screen.index'
import { PromptLink } from 'shared/ui/PromptLink/prompt-link.index'
import { TextField, type TextFieldRef } from 'shared/ui/TextField/text-field.index'
import { useToast } from 'shared/ui/Toast/toast.index'

import { useSendEmailCode } from '../../api/use-email-code'
import { authMessages } from '../../lib/messages'
import { isEmail, isNickname, limits } from '../../lib/validation'

export type SignUpProfile = { nickname: string; email: string }

const EMAIL_ERRORS = new Set(['AUTH_EMAIL_TAKEN', 'AUTH_EMAIL_INVALID'])

type SignUpFormProps = {
  onSent: (profile: SignUpProfile) => void
}

// Sending the code also checks the email, so a taken address is caught on this step.
export function SignUpForm({ onSent }: SignUpFormProps) {
  const router = useRouter()
  const toast = useToast()
  const send = useSendEmailCode()
  const [nickname, setNickname] = useState('')
  const [email, setEmail] = useState('')
  const [hasEmailError, setHasEmailError] = useState(false)
  const emailRef = useRef<TextFieldRef>(null)

  const canSubmit = isNickname(nickname) && isEmail(email)

  const handleSubmit = () => {
    if (!canSubmit || send.isPending) return
    const profile = { nickname: nickname.trim(), email: email.trim() }
    send.mutate(
      { email: profile.email, purpose: 'sign-up' },
      {
        onSuccess: () => {
          toast.show(authMessages.emailCode.sent)
          onSent(profile)
        },
        onError: (error) => {
          setHasEmailError(EMAIL_ERRORS.has(errorCode(error)))
          toast.show(errorMessage(error, authMessages.problem))
        },
      },
    )
  }

  return (
    <FormScreen
      title={authMessages.signUp.title}
      extra={
        <PromptLink
          prompt={authMessages.prompt.toSignIn}
          action={authMessages.prompt.signIn}
          onPress={() => router.dismissTo('/sign-in')}
        />
      }
      cta={{
        label: authMessages.signUp.next,
        onPress: handleSubmit,
        isDisabled: !canSubmit,
        isLoading: send.isPending,
      }}
    >
      <TextField
        label={authMessages.field.nickname}
        placeholder={authMessages.field.nicknamePlaceholder}
        value={nickname}
        onChangeText={setNickname}
        textContentType='nickname'
        maxLength={limits.nickname}
        returnKeyType='next'
        onSubmitEditing={() => emailRef.current?.focus()}
        submitBehavior='submit'
      />
      <TextField
        ref={emailRef}
        label={authMessages.field.email}
        placeholder={authMessages.field.emailPlaceholder}
        value={email}
        onChangeText={(value) => {
          setHasEmailError(false)
          setEmail(value)
        }}
        hasError={hasEmailError}
        keyboardType='email-address'
        textContentType='emailAddress'
        autoComplete='email'
        autoCapitalize='none'
        autoCorrect={false}
        returnKeyType='next'
        onSubmitEditing={handleSubmit}
      />
    </FormScreen>
  )
}
