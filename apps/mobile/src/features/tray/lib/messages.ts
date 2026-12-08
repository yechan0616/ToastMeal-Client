export const trayMessages = {
  title: '급식판 이미지',
  generate: '급식판 이미지 만들기',
  generating: '이미지를 만들고 있어요. 조금 걸려요.',
  caption: 'AI로 만든 이미지예요',
  imageLabel: (menu: string) => `AI로 만든 급식판 이미지: ${menu}`,
  problem: {
    TRAY_IMAGE_REJECTED: '이 메뉴로는 이미지를 만들 수 없어요.',
    TRAY_IMAGE_PROVIDER_UNAVAILABLE: '지금은 이미지를 만들 수 없어요. 잠시 후 다시 시도해 주세요.',
    TRAY_IMAGE_NO_DISHES: '메뉴가 없어 이미지를 만들 수 없어요.',
  } as Record<string, string>,
} as const
