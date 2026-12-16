import { router } from 'expo-router';
import { Text, View } from 'react-native';
import Buton from '../components/Buton';
import { Ekran, Mesaj, Yukleniyor, renk, stil } from '../components/ui';
import { bildirimleriGetir } from '../utils/storage';
import useBildirimVerisi from '../utils/useBildirimVerisi';

export default function AnaSayfa() {
  const { veri, hata } = useBildirimVerisi(bildirimleriGetir);
  const bekleyen = veri?.filter(({ durum }) => durum === 'Beklemede').length;
  const cozum = veri?.length ? Math.round(100 * veri.filter(({ durum }) => durum === 'Çözüldü').length / veri.length) : 0;

  return (
    <Ekran>
      <View style={[stil.kart, { backgroundColor: renk.lacivert, borderColor: renk.lacivert, padding: 24, gap: 16 }]}>
        <Text accessibilityRole="header" style={[stil.baslik, { color: renk.beyaz, fontSize: 32 }]}>Kampüste bir sorun mu var?</Text>
        <Text style={[stil.metin, { color: '#DEE4FC' }]}>Fotoğrafını çek, konumunu ekle ve bildiriminin durumunu takip et.</Text>
        <Buton baslik="Yeni bildirim oluştur" renk={renk.mercan} onPress={() => router.push('/yeni-bildirim')} />
      </View>

      {hata ? <Mesaj hata>Bildirim sayıları yüklenemedi.</Mesaj> : !veri ? <Yukleniyor /> : (
        <View style={[stil.satir, { alignItems: 'stretch' }]}>
          {[['Toplam', veri.length], ['Beklemede', bekleyen], ['Çözüm oranı', '%' + cozum]].map(([etiket, deger]) => (
            <View key={etiket} style={[stil.kart, { flexGrow: 1, flexBasis: 96, padding: 12, gap: 5 }]}>
              <Text style={[stil.baslik, { color: renk.indigo }]}>{deger}</Text>
              <Text style={stil.metin}>{etiket}</Text>
            </View>
          ))}
        </View>
      )}

      <Buton baslik="Bildirimlerim" onPress={() => router.push('/bildirimler')} />
      <Buton baslik="Kampüs haritası" renk={renk.lacivert} onPress={() => router.push('/kampus-haritasi')} />
      <View style={stil.kart}>
        <Text accessibilityRole="header" style={stil.araBaslik}>Nasıl kullanılır?</Text>
        <Mesaj>1. Sorunu fotoğrafla ve konumunu al.</Mesaj>
        <Mesaj>2. Başlık, açıklama ve kategoriyle bildirimi kaydet.</Mesaj>
        <Mesaj>3. Bildirimlerim ekranından durumunu güncelle.</Mesaj>
      </View>
    </Ekran>
  );
}
