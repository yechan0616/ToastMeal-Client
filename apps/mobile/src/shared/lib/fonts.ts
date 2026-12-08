import { useFonts } from 'expo-font'

export function useAppFonts() {
  const [isLoaded, error] = useFonts({
    'Pretendard-Regular': require('pretendard/dist/public/static/Pretendard-Regular.otf'),
    'Pretendard-Medium': require('pretendard/dist/public/static/Pretendard-Medium.otf'),
    'Pretendard-SemiBold': require('pretendard/dist/public/static/Pretendard-SemiBold.otf'),
    'Pretendard-Bold': require('pretendard/dist/public/static/Pretendard-Bold.otf'),
  })
  // A missing font falls back to the system font instead of blocking the app.
  return isLoaded || error !== null
}
