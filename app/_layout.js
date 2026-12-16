import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { renk } from '../components/ui';

export default function Layout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{
        headerStyle: { backgroundColor: renk.lacivert }, headerTintColor: renk.beyaz,
        headerTitleStyle: { fontWeight: '800' }, headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal', contentStyle: { backgroundColor: renk.zemin },
      }}>
        <Stack.Screen name="index" options={{ title: 'Akıllı Kampüs' }} />
        <Stack.Screen name="yeni-bildirim" options={{ title: 'Yeni bildirim' }} />
        <Stack.Screen name="bildirimler" options={{ title: 'Bildirimlerim' }} />
        <Stack.Screen name="bildirim/[id]" options={{ title: 'Bildirim detayı' }} />
        <Stack.Screen name="kampus-haritasi" options={{ title: 'Kampüs haritası' }} />
      </Stack>
    </>
  );
}
