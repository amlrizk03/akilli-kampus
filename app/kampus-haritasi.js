import { router } from 'expo-router';
import { Text, View } from 'react-native';
import Buton from '../components/Buton';
import KonumHaritasi from '../components/KonumHaritasi';
import { Ekran, Mesaj, Yukleniyor, stil } from '../components/ui';
import { kategoriler, kategoriRenkleri } from '../utils/bildirim';
import { bildirimleriGetir } from '../utils/storage';
import useBildirimVerisi from '../utils/useBildirimVerisi';

export default function KampusHaritasi() {
  const { veri, hata } = useBildirimVerisi(bildirimleriGetir);

  return (
    <Ekran>
      {hata ? <Mesaj hata>Harita için bildirimler yüklenemedi.</Mesaj> : !veri ? <Yukleniyor /> : !veri.length ? (
        <View style={stil.kart}>
          <Text accessibilityRole="header" style={stil.baslik}>Harita henüz boş</Text>
          <Mesaj>Bildirim eklediğinizde konumu burada görünecek.</Mesaj>
          <Buton baslik="Yeni bildirim oluştur" onPress={() => router.push('/yeni-bildirim')} />
        </View>
      ) : (
        <View style={stil.kart}>
          <Text accessibilityRole="header" style={stil.baslik}>Bildirim konumları</Text>
          <Mesaj>{veri.length} bildirim. Başlığı ve kategoriyi görmek için işaretçiye dokunun.</Mesaj>
          <KonumHaritasi key={veri.map(({ id }) => id).join(',')} bildirimler={veri} genis />
          <View style={stil.satir}>
            {kategoriler.filter((kategori) => veri.some((bildirim) => bildirim.kategori === kategori)).map((kategori) => (
              <View key={kategori} style={stil.satir}>
                <View style={{ backgroundColor: kategoriRenkleri[kategori], width: 11, height: 11, borderRadius: 6 }} />
                <Text style={stil.metin}>{kategori}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </Ekran>
  );
}
