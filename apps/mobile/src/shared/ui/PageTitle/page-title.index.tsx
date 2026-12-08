import { Text } from '../Text/text.index'

import * as S from './page-title.styled'

type PageTitleProps = {
  title: string
  subtitle?: string | null
  children?: React.ReactNode
}

export function PageTitle({ title, subtitle, children }: PageTitleProps) {
  return (
    <S.Wrapper>
      <S.Title>
        <Text variant='title1' accessibilityRole='header'>
          {title}
        </Text>
        {subtitle ? (
          <Text variant='title4' tone='secondary'>
            {subtitle}
          </Text>
        ) : null}
      </S.Title>
      {children}
    </S.Wrapper>
  )
}
