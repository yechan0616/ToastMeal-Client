import { ListRow, ListSection } from 'shared/ui/List/list.index'

import { profileMessages } from '../../lib/messages'

type AccountActionsProps = {
  onChangePassword: () => void
  onSignOut: () => void
  isSigningOut: boolean
  onDeleteAccount: () => void
}

export function AccountActions({
  onChangePassword,
  onSignOut,
  isSigningOut,
  onDeleteAccount,
}: AccountActionsProps) {
  return (
    <>
      <ListSection>
        <ListRow title={profileMessages.changePassword} hasChevron onPress={onChangePassword} />
      </ListSection>
      <ListSection>
        <ListRow
          title={profileMessages.signOut}
          tone='danger'
          onPress={isSigningOut ? undefined : onSignOut}
        />
      </ListSection>
      <ListSection footer={profileMessages.deleteFooter}>
        <ListRow title={profileMessages.deleteAccount} tone='danger' onPress={onDeleteAccount} />
      </ListSection>
    </>
  )
}
