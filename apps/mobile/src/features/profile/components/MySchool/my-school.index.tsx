import { ListRow, ListSection } from 'shared/ui/List/list.index'

import { useMe } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'

type MySchoolProps = {
  onChange: () => void
}

export function MySchool({ onChange }: MySchoolProps) {
  const { data: me } = useMe()
  if (!me) return null

  return (
    <ListSection header={profileMessages.school}>
      <ListRow
        title={me.school?.name ?? profileMessages.noSchool}
        subtitle={me.school?.address}
        hasChevron
        onPress={onChange}
      />
    </ListSection>
  )
}
