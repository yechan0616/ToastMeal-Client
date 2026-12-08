import { useRouter } from 'expo-router'

import { useChooseSchool } from 'features/profile'
import { SchoolSearch, schoolMessages } from 'features/schools'
import { PageTitle } from 'shared/ui/PageTitle/page-title.index'
import { Screen } from 'shared/ui/Screen/screen.index'

export default function ChooseSchoolScreen() {
  const router = useRouter()
  const choose = useChooseSchool()

  return (
    <Screen hasHeader={false}>
      <PageTitle title={schoolMessages.title} subtitle={schoolMessages.hint} />
      <SchoolSearch
        isSaving={choose.isPending}
        saveError={choose.error}
        onSelect={(school) => choose.mutate(school.id, { onSuccess: () => router.back() })}
      />
    </Screen>
  )
}
