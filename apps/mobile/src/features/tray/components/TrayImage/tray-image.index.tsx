import { ActivityIndicator } from 'react-native'

import { errorMessage } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'
import { Text } from 'shared/ui/Text/text.index'

import {
  useGenerateTrayImage,
  useIsGeneratingTrayImage,
  useTrayImage,
} from '../../api/tray-queries'
import { trayMessages } from '../../lib/messages'

import * as S from './tray-image.styled'

type TrayImageProps = {
  mealId: string
  dishes: string[]
}

// Generating calls Gemini every time, so it only happens on an explicit tap.
export function TrayImage({ mealId, dishes }: TrayImageProps) {
  const image = useTrayImage(mealId).data
  const generate = useGenerateTrayImage(mealId)
  const isGenerating = useIsGeneratingTrayImage(mealId)

  if (dishes.length === 0) return null

  const renderFrame = () => {
    if (image) {
      return (
        <S.Picture
          source={{ uri: image.imageUrl }}
          contentFit='cover'
          accessibilityLabel={trayMessages.imageLabel(dishes.join(', '))}
        />
      )
    }
    if (isGenerating) {
      return (
        <>
          <ActivityIndicator />
          <Text variant='body2' tone='secondary' isCentered>
            {trayMessages.generating}
          </Text>
        </>
      )
    }
    return (
      <S.Action>
        <Button label={trayMessages.generate} onPress={() => generate.mutate()} />
      </S.Action>
    )
  }

  return (
    <S.Block>
      <Text variant='title3'>{trayMessages.title}</Text>
      <S.Frame>{renderFrame()}</S.Frame>
      {image ? (
        <Text variant='caption' tone='secondary'>
          {trayMessages.caption}
        </Text>
      ) : null}
      {generate.error && !isGenerating ? (
        <Text variant='caption' tone='danger' accessibilityRole='alert'>
          {errorMessage(generate.error, trayMessages.problem)}
        </Text>
      ) : null}
    </S.Block>
  )
}
