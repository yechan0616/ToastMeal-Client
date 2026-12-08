import { useState } from 'react'
import { Alert } from 'react-native'

import { errorMessage, messages } from 'shared/lib/messages'
import { FormScreen } from 'shared/ui/FormScreen/form-screen.index'
import { TextField } from 'shared/ui/TextField/text-field.index'
import { useToast } from 'shared/ui/Toast/toast.index'

import { useDeleteAccount } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'
import { PASSWORD_MAX } from '../../lib/password'

type DeleteAccountFormProps = {
  onDeleted: () => void
}

export function DeleteAccountForm({ onDeleted }: DeleteAccountFormProps) {
  const toast = useToast()
  const deleteAccount = useDeleteAccount()
  const [password, setPassword] = useState('')
  const [hasError, setHasError] = useState(false)

  const handleSubmit = () => {
    if (password.length === 0 || deleteAccount.isPending) return
    Alert.alert(profileMessages.delete.confirmTitle, undefined, [
      { text: messages.common.cancel, style: 'cancel' },
      {
        text: profileMessages.delete.confirm,
        style: 'destructive',
        onPress: () =>
          deleteAccount.mutate(password, {
            onSuccess: onDeleted,
            onError: (error) => {
              setHasError(true)
              toast.show(errorMessage(error, profileMessages.problem))
            },
          }),
      },
    ])
  }

  return (
    <FormScreen
      title={profileMessages.delete.title}
      subtitle={profileMessages.delete.body}
      hasHeader
      cta={{
        label: profileMessages.delete.submit,
        onPress: handleSubmit,
        isDisabled: password.length === 0,
        isLoading: deleteAccount.isPending,
      }}
    >
      <TextField
        label={profileMessages.delete.password}
        placeholder={profileMessages.delete.passwordPlaceholder}
        value={password}
        onChangeText={(value) => {
          setHasError(false)
          setPassword(value)
        }}
        hasError={hasError}
        secureTextEntry
        textContentType='password'
        autoComplete='current-password'
        maxLength={PASSWORD_MAX}
        returnKeyType='done'
        onSubmitEditing={handleSubmit}
      />
    </FormScreen>
  )
}
