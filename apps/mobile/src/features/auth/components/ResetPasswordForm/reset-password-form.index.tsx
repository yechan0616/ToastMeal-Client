import { useRef, useState } from 'react'

import { errorMessage } from 'shared/lib/messages'
import { FormScreen } from 'shared/ui/FormScreen/form-screen.index'
import { TextField, type TextFieldRef } from 'shared/ui/TextField/text-field.index'
import { useToast } from 'shared/ui/Toast/toast.index'

import { useResetPassword } from '../../api/use-email-code'
import { authMessages } from '../../lib/messages'
import { isPassword, limits } from '../../lib/validation'

type PasswordPairProps = {
  title: string
  submitLabel: string
  isSaving: boolean
  onSubmit: (password: string) => void
  extra?: React.ReactNode
}

// Password and confirmation; a mismatch marks the second field and shows a toast.
export function PasswordPair({ title, submitLabel, isSaving, onSubmit, extra }: PasswordPairProps) {
  const toast = useToast()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [isMismatch, setIsMismatch] = useState(false)
  const confirmRef = useRef<TextFieldRef>(null)

  const canSubmit = isPassword(password) && confirm.length > 0

  const handleSubmit = () => {
    if (!canSubmit || isSaving) return
    if (password !== confirm) {
      setIsMismatch(true)
      toast.show(authMessages.passwordMismatch)
      return
    }
    onSubmit(password)
  }

  return (
    <FormScreen
      title={title}
      extra={extra}
      cta={{
        label: submitLabel,
        onPress: handleSubmit,
        isDisabled: !canSubmit,
        isLoading: isSaving,
      }}
    >
      <TextField
        label={authMessages.field.password}
        placeholder={authMessages.field.passwordPlaceholder}
        value={password}
        onChangeText={(value) => {
          setIsMismatch(false)
          setPassword(value)
        }}
        secureTextEntry
        textContentType='newPassword'
        autoComplete='new-password'
        maxLength={limits.password}
        returnKeyType='next'
        onSubmitEditing={() => confirmRef.current?.focus()}
        submitBehavior='submit'
      />
      <TextField
        ref={confirmRef}
        label={authMessages.field.passwordConfirm}
        placeholder={authMessages.field.passwordConfirmPlaceholder}
        value={confirm}
        onChangeText={(value) => {
          setIsMismatch(false)
          setConfirm(value)
        }}
        hasError={isMismatch}
        secureTextEntry
        textContentType='newPassword'
        autoComplete='new-password'
        maxLength={limits.password}
        returnKeyType='done'
        onSubmitEditing={handleSubmit}
      />
    </FormScreen>
  )
}

type ResetPasswordFormProps = {
  email: string
  code: string
  onDone: () => void
}

export function ResetPasswordForm({ email, code, onDone }: ResetPasswordFormProps) {
  const toast = useToast()
  const reset = useResetPassword()
  return (
    <PasswordPair
      title={authMessages.reset.title}
      submitLabel={authMessages.reset.submit}
      isSaving={reset.isPending}
      onSubmit={(newPassword) =>
        reset.mutate(
          { email, code, newPassword, purpose: 'reset-password' },
          {
            onSuccess: () => {
              toast.show(authMessages.reset.done)
              onDone()
            },
            onError: (error) => toast.show(errorMessage(error, authMessages.problem)),
          },
        )
      }
    />
  )
}
