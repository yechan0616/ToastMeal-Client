import { useState } from 'react'

import { errorMessage } from 'shared/lib/messages'
import { ListRow, ListSection } from 'shared/ui/List/list.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'

import { useMe, useRename } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'

import * as S from './profile-editor.styled'

const NICKNAME_MAX = 20

// The nickname field saves when editing ends.
export function ProfileEditor() {
  const me = useMe()
  const rename = useRename()
  const [draft, setDraft] = useState<string | null>(null)

  if (me.isPending) return <Loading />
  if (me.isError) return <Failure error={me.error} onRetry={() => me.refetch()} />

  const handleEndEditing = () => {
    const nickname = draft?.trim()
    if (!nickname || nickname === me.data.nickname) {
      setDraft(null)
      return
    }
    rename.mutate(nickname, { onSuccess: () => setDraft(null) })
  }

  return (
    <ListSection
      header={profileMessages.account}
      footer={rename.error ? errorMessage(rename.error) : undefined}
    >
      <S.Field>
        <S.Input
          value={draft ?? me.data.nickname}
          onChangeText={setDraft}
          onEndEditing={handleEndEditing}
          maxLength={NICKNAME_MAX}
          placeholder={profileMessages.nicknamePlaceholder}
          returnKeyType='done'
          clearButtonMode='while-editing'
          editable={!rename.isPending}
          accessibilityLabel={profileMessages.editNickname}
        />
      </S.Field>
      <ListRow title={me.data.email} tone='secondary' />
    </ListSection>
  )
}
