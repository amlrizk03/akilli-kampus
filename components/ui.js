import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const renk = {
  lacivert: '#14213D', indigo: '#4338A3', mercan: '#FF9B83', zemin: '#F4F5FB',
  beyaz: '#FFFFFF', metin: '#192440', ikincil: '#4D5974', cizgi: '#DCE0EE',
  lavanta: '#EDEAFE', hata: '#9A2F38',
};

export const stil = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renk.zemin },
  icerik: { padding: 20, gap: 16, paddingBottom: 28, width: '100%', maxWidth: 680, alignSelf: 'center' },
  kart: { backgroundColor: renk.beyaz, borderRadius: 22, padding: 18, borderWidth: 1, borderColor: renk.cizgi, gap: 12 },
  baslik: { color: renk.metin, fontWeight: '800', fontSize: 24 },
  araBaslik: { color: renk.metin, fontWeight: '800', fontSize: 17 },
  metin: { color: renk.ikincil, fontSize: 15, lineHeight: 22 },
  satir: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  girdi: { color: renk.metin, backgroundColor: renk.beyaz, borderColor: renk.cizgi, borderWidth: 1, borderRadius: 14, padding: 14, fontSize: 16 },
  fotograf: { width: '100%', height: 205, borderRadius: 16, backgroundColor: renk.lavanta },
});

export function Ekran({ children }) {
  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={stil.ekran}>
      <ScrollView contentContainerStyle={stil.icerik} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Mesaj({ children, hata = false }) {
  return <Text accessibilityRole={hata ? 'alert' : undefined} style={[stil.metin, hata && { color: renk.hata }]}>{children}</Text>;
}

export function Yukleniyor() {
  return <ActivityIndicator accessibilityLabel="Yükleniyor" color={renk.indigo} size="large" />;
}

export function Secenek({ baslik, secili, onPress, disabled = false }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: secili, disabled }}
      disabled={disabled} onPress={onPress}
      style={({ pressed }) => ({
        paddingHorizontal: 13, paddingVertical: 10, minHeight: 44, justifyContent: 'center',
        borderRadius: 20, borderWidth: 1, borderColor: secili ? renk.indigo : renk.cizgi,
        backgroundColor: secili ? renk.indigo : renk.beyaz, opacity: pressed || disabled ? 0.72 : 1,
      })}>
      <Text style={{ color: secili ? renk.beyaz : renk.metin, fontWeight: '700' }}>{baslik}</Text>
    </Pressable>
  );
}

export function Fotograf({ uri }) {
  return uri ? <Image source={{ uri }} style={stil.fotograf} accessibilityLabel="Bildirim fotoğrafı" /> : null;
}

export function Durum({ durum }) {
  return (
    <View style={{ alignSelf: 'flex-start', borderRadius: 16, paddingVertical: 5, paddingHorizontal: 10, backgroundColor: durum === 'Çözüldü' ? '#D9F4E7' : durum === 'Beklemede' ? '#FFE6DE' : renk.lavanta }}>
      <Text style={{ color: renk.metin, fontWeight: '700' }}>{durum}</Text>
    </View>
  );
}
