import { useRef, useState } from 'react';
import { Alert, Share, Text, View } from 'react-native';
import * as Linking from 'expo-linking';
import { router, useLocalSearchParams } from 'expo-router';
import Buton from '../../components/Buton';
import KonumHaritasi from '../../components/KonumHaritasi';
import { Durum, Ekran, Fotograf, Mesaj, Secenek, Yukleniyor, renk, stil } from '../../components/ui';
import { durumlar, haritaBaglantisi, tarihMetni } from '../../utils/bildirim';
import { bildirimGetir, bildirimGuncelle, bildirimSil } from '../../utils/storage';
import useBildirimVerisi from '../../utils/useBildirimVerisi';

export default function BildirimDetayi() {
  const { id } = useLocalSearchParams();
  const { veri, setVeri, hata } = useBildirimVerisi(bildirimGetir, id);
  const [mesgul, setMesgul] = useState(false);
  const kilit = useRef(false);

  async function degistir(gorev, hataMesaji) {
    if (kilit.current) return;
    kilit.current = true;
    setMesgul(true);
    try {
      await gorev();
    } catch {
      Alert.alert('İşlem tamamlanamadı', hataMesaji);
    } finally {
      kilit.current = false;
      setMesgul(false);
    }
  }

  if (hata) return <Ekran><Mesaj hata>Bildirim yüklenemedi.</Mesaj></Ekran>;
  if (veri === undefined) return <Ekran><Yukleniyor /></Ekran>;
  if (!veri) return <Ekran><Mesaj>Bildirim bulunamadı.</Mesaj></Ekran>;

  const { baslik, aciklama, kategori, fotograf, konum, adres, tarih, durum } = veri;
  const baglanti = haritaBaglantisi(konum);

  function silmeyiOnayla() {
    Alert.alert('Bildirim silinsin mi?', 'Bildirim ve kayıtlı fotoğrafı cihazdan kaldırılacak.', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Sil', style: 'destructive', onPress: () => degistir(async () => {
        await bildirimSil(id);
        if (router.canGoBack()) router.back();
        else router.replace('/bildirimler');
      }, 'Bildirim silinemedi. Tekrar deneyin.') },
    ]);
  }

  async function paylas() {
    try {
      await Share.share({ title: baslik, message: [baslik, kategori, aciklama, tarihMetni(tarih), baglanti].join('\n') });
    } catch {
      Alert.alert('Paylaşım açılamadı', 'Tekrar deneyin.');
    }
  }

  return (
    <Ekran>
      <View style={stil.kart}>
        <Fotograf uri={fotograf} />
        <View style={[stil.satir, { justifyContent: 'space-between' }]}>
          <Mesaj>{kategori}</Mesaj>
          <Durum durum={durum} />
        </View>
        <Text accessibilityRole="header" style={stil.baslik}>{baslik}</Text>
        <Mesaj>{aciklama}</Mesaj>
        <Mesaj>{tarihMetni(tarih)}</Mesaj>
      </View>
      <View style={stil.kart}>
        <Text accessibilityRole="header" style={stil.araBaslik}>Durumu güncelle</Text>
        <View style={stil.satir}>
          {durumlar.map((secenek) => (
            <Secenek key={secenek} baslik={secenek} secili={secenek === durum} disabled={mesgul}
              onPress={() => {
                if (secenek !== durum) degistir(async () => {
                  setVeri(await bildirimGuncelle(id, secenek));
                }, 'Durum güncellenemedi. Tekrar deneyin.');
              }} />
          ))}
        </View>
      </View>
      <View style={stil.kart}>
        <Text accessibilityRole="header" style={stil.araBaslik}>Konum</Text>
        <Mesaj>{adres || konum.latitude.toFixed(5) + ', ' + konum.longitude.toFixed(5)}</Mesaj>
        <KonumHaritasi bildirimler={[veri]} />
        <Buton baslik="Harici haritada aç" renk={renk.lacivert} onPress={() => {
          Linking.openURL(baglanti).catch(() => Alert.alert('Harita açılamadı', 'Tekrar deneyin.'));
        }} />
      </View>
      <Buton baslik="Paylaş" onPress={paylas} />
      <Buton baslik="Bildirimi sil" renk={renk.hata} disabled={mesgul} onPress={silmeyiOnayla} />
    </Ekran>
  );
}
