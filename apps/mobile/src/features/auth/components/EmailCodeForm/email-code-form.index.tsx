import { useRouter } from 'expo-router'
import { useEffect, useState } from 'react'

import type { EmailCodePurpose } from '@meal/api-types'

import { errorCode, errorMessage } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'
import { FormScreen } from 'shared/ui/FormScreen/form-screen.index'
import { PromptLink } from 'shared/ui/PromptLink/prompt-link.index'
import { TextField } from 'shared/ui/TextField/text-field.index'
import { useToast } from 'shared/ui/Toast/toast.index'

import { useSendEmailCode, useVerifyEmailCode } from '../../api/use-email-code'
import { authMessages } from '../../lib/messages'
import { isCode, limits } from '../../lib/validation'

const RESEND_SECONDS = 30
const TICK_MS = 1000

const formatTimer = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

type EmailCodeFormProps = {
  email: string
  purpose: EmailCodePurpose
  onVerified: (code: string) => void
}

export function EmailCodeForm({ email, purpose, onVerified }: EmailCodeFormProps) {
  const router = useRouter()
  const toast = useToast()
  const send = useSendEmailCode()
  const verify = useVerifyEmailCode()
  const [code, setCode] = useState('')
  const [hasError, setHasError] = useState(false)
  const [remaining, setRemaining] = useState(RESEND_SECONDS)

  useEffect(() => {
    if (remaining === 0) return
    const timer = setTimeout(() => setRemaining((value) => value - 1), TICK_MS)
    return () => clearTimeout(timer)
  }, [remaining])

  const handleResend = () => {
    if (remaining > 0) {
      toast.show(authMessages.emailCode.wait(remaining))
      return
    }
    send.mutate(
      { email, purpose },
      {
        onSuccess: () => {
          setRemaining(RESEND_SECONDS)
          toast.show(authMessages.emailCode.resent)
        },
        onError: (error) => toast.show(errorMessage(error, authMessages.problem)),
      },
    )
  }

  const handleSubmit = () => {
    if (!isCode(code) || verify.isPending) return
    verify.mutate(
      { email, purpose, code },
      {
        onSuccess: () => onVerified(code),
        onError: (error) => {
          setHasError(errorCode(error) === 'AUTH_EMAIL_CODE_INVALID')
          toast.show(errorMessage(error, authMessages.problem))
        },
      },
    )
  }

  return (
    <FormScreen
      title={authMessages.emailCode.title}
      extra={
        <PromptLink
          prompt={authMessages.prompt.toSignUp}
          action={authMessages.prompt.signUp}
          onPress={() => router.dismissTo('/sign-up')}
        />
      }
      cta={{
        label: authMessages.emailCode.submit,
        onPress: handleSubmit,
        isDisabled: !isCode(code),
        isLoading: verify.isPending,
      }}
    >
      <TextField
        label={authMessages.field.code}
        placeholder={authMessages.field.codePlaceholder}
        value={code}
        onChangeText={(value) => {
          setHasError(false)
          setCode(value.replace(/\D/g, ''))
        }}
        trailing={formatTimer(remaining)}
        hasError={hasError}
        keyboardType='number-pad'
        textContentType='oneTimeCode'
        autoComplete='one-time-code'
        maxLength={limits.code}
        returnKeyType='done'
        onSubmitEditing={handleSubmit}
        autoFocus
      />
      <Button
        label={authMessages.emailCode.resend}
        variant='chip'
        onPress={handleResend}
        isLoading={send.isPending}
      />
    </FormScreen>
  )
}
