import { useState } from 'react';
import { FlatList, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Durum, Fotograf, Mesaj, Secenek, Yukleniyor, renk, stil } from '../components/ui';
import { kategoriler, tarihMetni } from '../utils/bildirim';
import { bildirimleriGetir } from '../utils/storage';
import useBildirimVerisi from '../utils/useBildirimVerisi';

export default function Bildirimler() {
  const { veri, hata } = useBildirimVerisi(bildirimleriGetir);
  const [arama, setArama] = useState('');
  const [kategori, setKategori] = useState('Tümü');
  const sorgu = arama.trim().toLocaleLowerCase('tr-TR');
  const liste = (veri ?? []).filter((kayit) =>
    (kategori === 'Tümü' || kayit.kategori === kategori) &&
    [kayit.baslik, kayit.aciklama].some((metin) => metin.toLocaleLowerCase('tr-TR').includes(sorgu)));

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={stil.ekran}>
      <FlatList contentContainerStyle={stil.icerik} data={liste} keyExtractor={({ id }) => id}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={{ gap: 12 }}>
            <Text accessibilityRole="header" style={stil.baslik}>Kayıtlı bildirimler</Text>
            <TextInput style={stil.girdi} accessibilityLabel="Bildirim ara" placeholder="Başlık veya açıklama ara"
              placeholderTextColor={renk.ikincil} value={arama} onChangeText={setArama} returnKeyType="search" />
            <ScrollView horizontal keyboardShouldPersistTaps="handled" contentContainerStyle={{ gap: 8 }}>
              {['Tümü', ...kategoriler].map((secenek) => (
                <Secenek key={secenek} baslik={secenek} secili={kategori === secenek} onPress={() => setKategori(secenek)} />
              ))}
            </ScrollView>
            {hata && <Mesaj hata>Bildirimler yüklenemedi.</Mesaj>}
          </View>
        }
        ListEmptyComponent={hata ? null : !veri ? <Yukleniyor /> : (
          <View style={stil.kart}><Mesaj>{veri.length ? 'Arama veya filtreye uygun bildirim bulunamadı.' : 'Henüz kayıtlı bildirim yok.'}</Mesaj></View>
        )}
        renderItem={({ item }) => (
          <Pressable accessibilityRole="button" accessibilityLabel={item.baslik + ', ' + item.kategori + ', ' + item.durum}
            onPress={() => router.push({ pathname: '/bildirim/[id]', params: { id: item.id } })}
            style={({ pressed }) => [stil.kart, { opacity: pressed ? 0.76 : 1 }]}>
            <Fotograf uri={item.fotograf} />
            <View style={[stil.satir, { justifyContent: 'space-between' }]}>
              <Text style={stil.metin}>{item.kategori}</Text>
              <Durum durum={item.durum} />
            </View>
            <Text style={stil.araBaslik}>{item.baslik}</Text>
            <Text numberOfLines={2} style={stil.metin}>{item.aciklama}</Text>
            <Text style={stil.metin}>{tarihMetni(item.tarih)}</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}
