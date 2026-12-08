import type { School } from '@meal/api-types'

import { formatLongDate, today } from 'shared/lib/date'
import { Button } from 'shared/ui/Button/button.index'
import { PageTitle } from 'shared/ui/PageTitle/page-title.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'

import { useMe } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'

type SchoolGateProps = {
  reason: string
  onRegister: () => void
  children: (school: School) => React.ReactNode
  frame?: (content: React.ReactNode) => React.ReactNode
}

const asIs = (content: React.ReactNode) => content

// Screens that need a school show today's date and a register button until one is chosen.
export function SchoolGate({ reason, onRegister, children, frame = asIs }: SchoolGateProps) {
  const me = useMe()

  if (me.isPending) return frame(<Loading />)
  if (me.isError) return frame(<Failure error={me.error} onRetry={() => me.refetch()} />)
  if (me.data.school) return children(me.data.school)

  return frame(
    <PageTitle title={formatLongDate(today())} subtitle={reason}>
      <Button label={profileMessages.registerSchool} variant='chip' onPress={onRegister} />
    </PageTitle>,
  )
}
