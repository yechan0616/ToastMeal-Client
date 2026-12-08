import { useRouter } from 'expo-router'
import { useRef, useState } from 'react'

import { FormScreen } from 'shared/ui/FormScreen/form-screen.index'
import { PromptLink } from 'shared/ui/PromptLink/prompt-link.index'
import { TextField, type TextFieldRef } from 'shared/ui/TextField/text-field.index'

import { authMessages } from '../../lib/messages'
import { isEmail, isNickname, limits } from '../../lib/validation'

export type SignUpProfile = { nickname: string; email: string }

type SignUpFormProps = {
  onNext: (profile: SignUpProfile) => void
}

export function SignUpForm({ onNext }: SignUpFormProps) {
  const router = useRouter()
  const [nickname, setNickname] = useState('')
  const [email, setEmail] = useState('')
  const emailRef = useRef<TextFieldRef>(null)

  const canSubmit = isNickname(nickname) && isEmail(email)

  const handleSubmit = () => {
    if (canSubmit) onNext({ nickname: nickname.trim(), email: email.trim() })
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
      cta={{ label: authMessages.signUp.next, onPress: handleSubmit, isDisabled: !canSubmit }}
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
        onChangeText={setEmail}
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
