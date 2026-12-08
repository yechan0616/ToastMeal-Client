const palette = {
  black: '#000000',
  ink: '#111111',
  white: '#FFFFFF',
  gray50: '#F7F7FB',
  gray100: '#F0F0F0',
  gray200: '#E5E5EC',
  gray500: '#9B9B9B',
  gray600: '#767676',
  red: '#DC0000',
  blue: '#007FFF',
  yellow: '#FFB800',
  night: '#121212',
  night100: '#1E1E22',
  night200: '#2A2A2E',
  night300: '#34343A',
  night500: '#6F6F6F',
  night600: '#A0A0A8',
  redDark: '#FF5A5A',
  blueDark: '#4DA3FF',
}

export const lightColor = {
  text: {
    primary: palette.black,
    secondary: palette.gray600,
    tertiary: palette.gray500,
    inverse: palette.white,
    link: palette.blue,
  },
  bg: {
    base: palette.white,
    subtle: palette.gray50,
    toast: palette.white,
  },
  action: {
    primary: palette.ink,
    onPrimary: palette.white,
    disabled: palette.gray100,
    onDisabled: palette.gray500,
  },
  border: {
    input: palette.gray200,
    focus: palette.ink,
  },
  separator: palette.gray200,
  status: {
    danger: palette.red,
  },
  accent: {
    star: palette.yellow,
  },
  shadow: 'rgba(35, 48, 59, 0.08)',
}

export const darkColor: typeof lightColor = {
  text: {
    primary: palette.white,
    secondary: palette.night600,
    tertiary: palette.night500,
    inverse: palette.ink,
    link: palette.blueDark,
  },
  bg: {
    base: palette.night,
    subtle: palette.night100,
    toast: palette.night200,
  },
  action: {
    primary: palette.white,
    onPrimary: palette.ink,
    disabled: palette.night200,
    onDisabled: palette.night500,
  },
  border: {
    input: palette.night300,
    focus: palette.white,
  },
  separator: palette.night300,
  status: {
    danger: palette.redDark,
  },
  accent: {
    star: palette.yellow,
  },
  shadow: 'rgba(0, 0, 0, 0.4)',
}
