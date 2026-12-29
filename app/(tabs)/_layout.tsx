import { SymbolView } from 'expo-symbols';
import { Tabs } from 'expo-router';

import { useColorScheme } from '@/components/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colorScheme === 'dark' ? '#afc2ff' : '#0647ae',
        tabBarInactiveTintColor: '#c5c8d1',
        tabBarLabelStyle: { fontFamily: 'HubotSansExpandedBold', fontSize: 10 },
        headerTitleStyle: { fontFamily: 'HubotSansExpandedBold', fontSize: 16 },
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colorScheme === 'dark' ? '#292a27' : '#2e302d',
          borderTopColor: colorScheme === 'dark' ? '#444752' : '#444752',
          height: 58,
          marginHorizontal: 20,
          marginBottom: 14,
          borderRadius: 30,
          position: 'absolute',
        },
        tabBarItemStyle: { paddingVertical: 5 },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Control',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'drop.fill',
                android: 'water_drop',
                web: 'water_drop',
              }}
              tintColor={color}
              size={20}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Schedule',
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: 'calendar',
                android: 'calendar_month',
                web: 'calendar_month',
              }}
              tintColor={color}
              size={20}
            />
          ),
        }}
      />
    </Tabs>
  );
}
