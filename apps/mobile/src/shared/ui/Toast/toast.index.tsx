import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Animated } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { Text } from '../Text/text.index'

import * as S from './toast.styled'

const VISIBLE_MS = 2500
const FADE_MS = 180

type ToastContextValue = { show: (message: string) => void }

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const insets = useSafeAreaInsets()
  const [message, setMessage] = useState<string | null>(null)
  const [opacity] = useState(() => new Animated.Value(0))
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const show = useCallback(
    (next: string) => {
      if (timer.current) clearTimeout(timer.current)
      setMessage(next)
      Animated.timing(opacity, { toValue: 1, duration: FADE_MS, useNativeDriver: true }).start()
      timer.current = setTimeout(() => {
        Animated.timing(opacity, { toValue: 0, duration: FADE_MS, useNativeDriver: true }).start(
          () => setMessage(null),
        )
      }, VISIBLE_MS)
    },
    [opacity],
  )

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  const value = useMemo(() => ({ show }), [show])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {message ? (
        <S.Layer $top={insets.top} pointerEvents='none'>
          <Animated.View style={{ opacity }}>
            <S.Pill accessibilityRole='alert' accessibilityLiveRegion='polite'>
              <Text variant='label'>{message}</Text>
            </S.Pill>
          </Animated.View>
        </S.Layer>
      ) : null}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const value = useContext(ToastContext)
  if (!value) throw new Error('useToast must be used inside ToastProvider')
  return value
}
