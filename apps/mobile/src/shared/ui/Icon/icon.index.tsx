import { SymbolView, type SFSymbol, type SymbolWeight } from 'expo-symbols'
import {
  CaretLeft,
  CaretRight,
  ChatsCircle,
  ForkKnife,
  NotePencil,
  DotsThreeCircle,
  Star,
  type IconProps,
} from 'phosphor-react-native'

function StarFill(props: IconProps) {
  return <Star {...props} weight='fill' />
}

// SF Symbols on iOS; Phosphor stand-ins where SF Symbols do not exist (Android).
const FALLBACKS: Partial<Record<SFSymbol, React.ComponentType<IconProps>>> = {
  'chevron.right': CaretRight,
  'chevron.left': CaretLeft,
  'fork.knife': ForkKnife,
  'bubble.left.and.bubble.right': ChatsCircle,
  'square.and.pencil': NotePencil,
  'ellipsis.circle': DotsThreeCircle,
  star: Star,
  'star.fill': StarFill,
}

type IconName = keyof typeof FALLBACKS

type IconComponentProps = {
  name: IconName
  size: number
  color: string
  weight?: SymbolWeight
}

export function Icon({ name, size, color, weight = 'regular' }: IconComponentProps) {
  const Fallback = FALLBACKS[name] ?? CaretRight
  return (
    <SymbolView
      name={name}
      size={size}
      tintColor={color}
      weight={weight}
      fallback={<Fallback size={size} color={color} />}
    />
  )
}

export type { IconName }
