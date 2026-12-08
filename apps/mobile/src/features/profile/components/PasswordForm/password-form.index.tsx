import { useRef, useState } from 'react'

import { errorCode, errorMessage } from 'shared/lib/messages'
import { FormScreen } from 'shared/ui/FormScreen/form-screen.index'
import { TextField, type TextFieldRef } from 'shared/ui/TextField/text-field.index'
import { useToast } from 'shared/ui/Toast/toast.index'

import { useChangePassword } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'
import { PASSWORD_MAX, isNewPassword } from '../../lib/password'

type PasswordFormProps = {
  onDone: () => void
}

export function PasswordForm({ onDone }: PasswordFormProps) {
  const toast = useToast()
  const change = useChangePassword()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [errorField, setErrorField] = useState<'current' | 'next' | null>(null)
  const nextRef = useRef<TextFieldRef>(null)

  const canSubmit = currentPassword.length > 0 && isNewPassword(newPassword)

  const handleSubmit = () => {
    if (!canSubmit || change.isPending) return
    change.mutate(
      { currentPassword, newPassword },
      {
        onSuccess: () => {
          toast.show(profileMessages.password.done)
          onDone()
        },
        onError: (error) => {
          setErrorField(errorCode(error) === 'AUTH_PASSWORD_WEAK' ? 'next' : 'current')
          toast.show(errorMessage(error, profileMessages.problem))
        },
      },
    )
  }

  return (
    <FormScreen
      title={profileMessages.password.title}
      hasHeader
      cta={{
        label: profileMessages.password.submit,
        onPress: handleSubmit,
        isDisabled: !canSubmit,
        isLoading: change.isPending,
      }}
    >
      <TextField
        label={profileMessages.password.current}
        placeholder={profileMessages.password.currentPlaceholder}
        value={currentPassword}
        onChangeText={(value) => {
          setErrorField(null)
          setCurrentPassword(value)
        }}
        hasError={errorField === 'current'}
        secureTextEntry
        textContentType='password'
        autoComplete='current-password'
        maxLength={PASSWORD_MAX}
        returnKeyType='next'
        onSubmitEditing={() => nextRef.current?.focus()}
        submitBehavior='submit'
      />
      <TextField
        ref={nextRef}
        label={profileMessages.password.next}
        placeholder={profileMessages.password.nextPlaceholder}
        value={newPassword}
        onChangeText={(value) => {
          setErrorField(null)
          setNewPassword(value)
        }}
        hasError={errorField === 'next'}
        secureTextEntry
        textContentType='newPassword'
        autoComplete='new-password'
        maxLength={PASSWORD_MAX}
        returnKeyType='done'
        onSubmitEditing={handleSubmit}
      />
    </FormScreen>
  )
}
