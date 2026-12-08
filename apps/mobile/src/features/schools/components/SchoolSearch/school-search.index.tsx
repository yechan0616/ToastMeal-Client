import { useState } from 'react'
import { Alert } from 'react-native'

import type { School } from '@meal/api-types'

import { errorMessage, messages } from 'shared/lib/messages'
import { ListRow, ListSection } from 'shared/ui/List/list.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'
import { TextField } from 'shared/ui/TextField/text-field.index'

import { QUERY_MIN, useSchoolSearch } from '../../api/school-queries'
import { useDebouncedValue } from '../../hooks/use-debounced-value'
import { schoolMessages } from '../../lib/messages'

import * as S from './school-search.styled'

const DEBOUNCE_MS = 300
const QUERY_MAX = 30

type SchoolSearchProps = {
  onSelect: (school: School) => void
  isSaving: boolean
  saveError: Error | null
}

export function SchoolSearch({ onSelect, isSaving, saveError }: SchoolSearchProps) {
  const [input, setInput] = useState('')
  const query = useDebouncedValue(input.trim(), DEBOUNCE_MS)
  const search = useSchoolSearch(query)

  const handlePress = (school: School) => {
    if (isSaving) return
    Alert.alert(schoolMessages.confirm(school.name), undefined, [
      { text: messages.common.cancel, style: 'cancel' },
      { text: schoolMessages.choose, onPress: () => onSelect(school) },
    ])
  }

  const renderResults = () => {
    if (query.length < QUERY_MIN) return <Empty message={schoolMessages.hint} />
    if (search.isPending) return <Loading />
    if (search.isError) {
      return (
        <Failure
          error={search.error}
          onRetry={() => search.refetch()}
          domain={schoolMessages.problem}
        />
      )
    }
    if (search.data.length === 0) return <Empty message={schoolMessages.empty} />
    return (
      <ListSection>
        {search.data.map((school) => (
          <ListRow
            key={school.id}
            title={school.name}
            subtitle={`${schoolMessages.kind[school.kind]} · ${school.region}`}
            note={school.address}
            onPress={() => handlePress(school)}
          />
        ))}
      </ListSection>
    )
  }

  return (
    <>
      <S.Field>
        <TextField
          value={input}
          onChangeText={setInput}
          placeholder={schoolMessages.placeholder}
          maxLength={QUERY_MAX}
          autoCorrect={false}
          returnKeyType='search'
          clearButtonMode='while-editing'
          autoFocus
        />
        {saveError ? (
          <Text variant='body2' tone='danger' accessibilityRole='alert'>
            {errorMessage(saveError, schoolMessages.problem)}
          </Text>
        ) : null}
      </S.Field>
      {renderResults()}
    </>
  )
}
