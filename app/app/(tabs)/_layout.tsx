import { Tabs } from 'expo-router';
import { ColorValue, Text } from 'react-native';
import { colors } from '../../components/ui';

const icon = (glyph: string) => ({ color }: { color: ColorValue }) => (
  <Text style={{ color, fontSize: 20 }}>{glyph}</Text>
);

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        headerStyle: { backgroundColor: colors.surface },
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Лічильники', tabBarIcon: icon('◷') }} />
      <Tabs.Screen name="charts" options={{ title: 'Графіки', tabBarIcon: icon('▥') }} />
      <Tabs.Screen name="tariffs" options={{ title: 'Тарифи', tabBarIcon: icon('₴') }} />
      <Tabs.Screen name="more" options={{ title: 'Ще', tabBarIcon: icon('☰') }} />
    </Tabs>
  );
}
