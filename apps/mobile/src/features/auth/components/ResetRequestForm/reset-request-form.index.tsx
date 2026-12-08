import { useRouter } from 'expo-router'
import { useState } from 'react'

import { errorMessage } from 'shared/lib/messages'
import { FormScreen } from 'shared/ui/FormScreen/form-screen.index'
import { PromptLink } from 'shared/ui/PromptLink/prompt-link.index'
import { TextField } from 'shared/ui/TextField/text-field.index'
import { useToast } from 'shared/ui/Toast/toast.index'

import { useSendEmailCode } from '../../api/use-email-code'
import { authMessages } from '../../lib/messages'
import { isEmail } from '../../lib/validation'

type ResetRequestFormProps = {
  onSent: (email: string) => void
}

export function ResetRequestForm({ onSent }: ResetRequestFormProps) {
  const router = useRouter()
  const toast = useToast()
  const send = useSendEmailCode()
  const [email, setEmail] = useState('')

  const handleSubmit = () => {
    if (!isEmail(email) || send.isPending) return
    const trimmed = email.trim()
    send.mutate(
      { email: trimmed, purpose: 'reset-password' },
      {
        onSuccess: () => {
          toast.show(authMessages.emailCode.sent)
          onSent(trimmed)
        },
        onError: (error) => toast.show(errorMessage(error, authMessages.problem)),
      },
    )
  }

  return (
    <FormScreen
      title={authMessages.reset.title}
      extra={
        <PromptLink
          prompt={authMessages.prompt.toSignUp}
          action={authMessages.prompt.signUp}
          onPress={() => router.replace('/sign-up')}
        />
      }
      cta={{
        label: authMessages.reset.next,
        onPress: handleSubmit,
        isDisabled: !isEmail(email),
        isLoading: send.isPending,
      }}
    >
      <TextField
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
        autoFocus
      />
    </FormScreen>
  )
}
