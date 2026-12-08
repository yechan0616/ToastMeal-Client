import { useRouter } from 'expo-router'
import { useRef, useState } from 'react'

import type { UserSession } from '@meal/api-types'

import { errorMessage } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'
import { FormScreen } from 'shared/ui/FormScreen/form-screen.index'
import { PromptLink } from 'shared/ui/PromptLink/prompt-link.index'
import { TextField, type TextFieldRef } from 'shared/ui/TextField/text-field.index'
import { useToast } from 'shared/ui/Toast/toast.index'

import { useSignIn } from '../../api/use-sign-in'
import { HAS_EMAIL_CODES } from '../../lib/features'
import { authMessages } from '../../lib/messages'
import { isEmail, limits } from '../../lib/validation'

type SignInFormProps = {
  onSignedIn: (session: UserSession) => void
}

export function SignInForm({ onSignedIn }: SignInFormProps) {
  const router = useRouter()
  const toast = useToast()
  const signIn = useSignIn({ onSignedIn })
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [hasError, setHasError] = useState(false)
  const passwordRef = useRef<TextFieldRef>(null)

  const canSubmit = isEmail(email) && password.length > 0

  const handleSubmit = () => {
    if (!canSubmit || signIn.isPending) return
    signIn.mutate(
      { email: email.trim(), password },
      {
        onError: (error) => {
          setHasError(true)
          toast.show(errorMessage(error, authMessages.problem))
        },
      },
    )
  }

  const handleForgot = () => {
    if (HAS_EMAIL_CODES) router.push('/reset-password')
    else toast.show(authMessages.reset.unavailable)
  }

  const clearError =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setHasError(false)
      setter(value)
    }

  return (
    <FormScreen
      title={authMessages.signIn.title}
      subtitle={authMessages.signIn.subtitle}
      extra={
        <PromptLink
          prompt={authMessages.prompt.toSignUp}
          action={authMessages.prompt.signUp}
          onPress={() => router.push('/sign-up')}
        />
      }
      cta={{
        label: authMessages.signIn.submit,
        onPress: handleSubmit,
        isDisabled: !canSubmit,
        isLoading: signIn.isPending,
      }}
    >
      <TextField
        label={authMessages.field.email}
        placeholder={authMessages.field.emailPlaceholder}
        value={email}
        onChangeText={clearError(setEmail)}
        hasError={hasError}
        keyboardType='email-address'
        textContentType='emailAddress'
        autoComplete='email'
        autoCapitalize='none'
        autoCorrect={false}
        returnKeyType='next'
        onSubmitEditing={() => passwordRef.current?.focus()}
        submitBehavior='submit'
      />
      <TextField
        ref={passwordRef}
        label={authMessages.field.password}
        placeholder={authMessages.field.passwordPlaceholder}
        value={password}
        onChangeText={clearError(setPassword)}
        hasError={hasError}
        secureTextEntry
        textContentType='password'
        autoComplete='current-password'
        maxLength={limits.password}
        returnKeyType='done'
        onSubmitEditing={handleSubmit}
      />
      <Button label={authMessages.signIn.forgotPassword} variant='chip' onPress={handleForgot} />
    </FormScreen>
  )
}
