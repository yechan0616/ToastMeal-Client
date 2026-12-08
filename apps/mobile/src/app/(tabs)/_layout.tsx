import { useTheme } from '@emotion/react'
import { NativeTabs } from 'expo-router/native-tabs'

import { messages } from 'shared/lib/messages'

export default function TabsLayout() {
  const theme = useTheme()

  return (
    <NativeTabs minimizeBehavior='onScrollDown' tintColor={theme.color.action.primary}>
      <NativeTabs.Trigger name='meals'>
        <NativeTabs.Trigger.Label>{messages.tabs.meals}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf='fork.knife' md='restaurant' />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='board'>
        <NativeTabs.Trigger.Label>{messages.tabs.board}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{
            default: 'bubble.left.and.bubble.right',
            selected: 'bubble.left.and.bubble.right.fill',
          }}
          md='forum'
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='my'>
        <NativeTabs.Trigger.Label>{messages.tabs.my}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person.crop.circle', selected: 'person.crop.circle.fill' }}
          md='account_circle'
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
