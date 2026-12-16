import { useRef, useState } from 'react';
import { Alert, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import Buton from '../components/Buton';
import { Ekran, Fotograf, Mesaj, Secenek, renk, stil } from '../components/ui';
import { kategoriler, durumlar } from '../utils/bildirim';
import { bildirimKaydet } from '../utils/storage';

export default function YeniBildirim() {
  const [baslik, setBaslik] = useState('');
  const [aciklama, setAciklama] = useState('');
  const [kategori, setKategori] = useState(kategoriler[0]);
  const [fotograf, setFotograf] = useState(null);
  const [konum, setKonum] = useState(null);
  const [adres, setAdres] = useState('');
  const [islem, setIslem] = useState(null);
  const [mesaj, setMesaj] = useState(null);
  const kilit = useRef(false);

  async function calistir(ad, gorev, hata) {
    if (kilit.current) return;
    kilit.current = true;
    setIslem(ad);
    setMesaj(null);
    try {
      await gorev();
    } catch {
      Alert.alert('İşlem tamamlanamadı', hata);
    } finally {
      kilit.current = false;
      setIslem(null);
    }
  }

  function fotografSec(kamera) {
    calistir(kamera ? 'kamera' : 'galeri', async () => {
      const izin = kamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!izin.granted) {
        Alert.alert('Fotoğraf erişimi kapalı', 'Telefon ayarlarından ilgili izni verip tekrar deneyin.');
        return;
      }
      const secenekler = { mediaTypes: ['images'], allowsEditing: true, quality: 0.6 };
      const sonuc = kamera
        ? await ImagePicker.launchCameraAsync(secenekler)
        : await ImagePicker.launchImageLibraryAsync(secenekler);
      if (sonuc.canceled) {
        setMesaj('Fotoğraf seçimi iptal edildi.');
        return;
      }
      setFotograf(sonuc.assets[0]);
    }, 'Fotoğraf alınamadı. Tekrar deneyin.');
  }

  function konumAl() {
    calistir('konum', async () => {
      const izin = await Location.requestForegroundPermissionsAsync();
      if (!izin.granted) {
        Alert.alert('Konum izni gerekli', 'Telefon ayarlarından konum iznini verip tekrar deneyin.');
        return;
      }
      if (!await Location.hasServicesEnabledAsync()) {
        Alert.alert('Konum servisi kapalı', 'Telefonunuzda konum servisini açıp tekrar deneyin.');
        return;
      }
      const { coords: { latitude, longitude } } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const koordinat = { latitude, longitude };
      setKonum(koordinat);
      setAdres('');
      const [yer] = await Location.reverseGeocodeAsync(koordinat).catch(() => []);
      const adresMetni = yer?.formattedAddress || (yer ? [...new Set([yer.street, yer.district, yer.city, yer.region, yer.country].filter(Boolean))].join(', ') : '');
      setAdres(adresMetni);
    }, 'GPS konumu alınamadı. Konum servisini kontrol edip tekrar deneyin.');
  }

  function kaydet() {
    const eksikler = [
      !baslik.trim() && 'başlık', !aciklama.trim() && 'açıklama',
      !fotograf && 'fotoğraf', !konum && 'konum',
    ].filter(Boolean);
    if (eksikler.length) {
      Alert.alert('Eksik bilgi', 'Lütfen şu alanları tamamlayın: ' + eksikler.join(', ') + '.');
      return;
    }
    calistir('kayit', async () => {
      const simdi = new Date();
      await bildirimKaydet({
        id: String(simdi.getTime()), baslik: baslik.trim(), aciklama: aciklama.trim(),
        kategori, fotograf: fotograf.uri, konum, adres, tarih: simdi.toISOString(), durum: durumlar[0],
      }, fotograf.fileName);
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      router.replace('/bildirimler');
    }, 'Bildirim kaydedilemedi. Tekrar deneyin.');
  }

  const tamamlanan = [baslik.trim(), aciklama.trim(), fotograf, konum].filter(Boolean).length;

  return (
    <Ekran>
      <View style={[stil.kart, { backgroundColor: renk.lavanta }]}>
        <Text accessibilityRole="header" style={stil.baslik}>Sorunu bildir</Text>
        <Mesaj>{tamamlanan} / 4 zorunlu alan tamamlandı</Mesaj>
        <View style={{ height: 6, borderRadius: 3, backgroundColor: '#D6CCFC' }}>
          <View style={{ width: tamamlanan * 25 + '%', height: 6, borderRadius: 3, backgroundColor: renk.indigo }} />
        </View>
      </View>
      <View style={stil.kart}>
        <Text style={stil.araBaslik}>Fotoğraf</Text>
        <Fotograf uri={fotograf?.uri} />
        <View style={stil.satir}>
          <Secenek baslik="Kamera" disabled={!!islem} onPress={() => fotografSec(true)} />
          <Secenek baslik="Galeriden seç" disabled={!!islem} onPress={() => fotografSec(false)} />
        </View>
        {mesaj && <Mesaj>{mesaj}</Mesaj>}
      </View>
      <View style={stil.kart}>
        <Text style={stil.araBaslik}>Başlık</Text>
        <TextInput accessibilityLabel="Başlık" style={stil.girdi} placeholder="Örn. Kırık kaldırım taşı" placeholderTextColor={renk.ikincil}
          value={baslik} onChangeText={setBaslik} maxLength={100} />
        <Text style={stil.araBaslik}>Açıklama</Text>
        <TextInput accessibilityLabel="Açıklama" style={[stil.girdi, { minHeight: 110, textAlignVertical: 'top' }]}
          placeholder="Sorunu kısaca anlatın" placeholderTextColor={renk.ikincil}
          multiline value={aciklama} onChangeText={setAciklama} maxLength={1200} />
        <Text style={stil.araBaslik}>Kategori</Text>
        <View style={stil.satir}>
          {kategoriler.map((secenek) => (
            <Secenek key={secenek} baslik={secenek} secili={secenek === kategori} onPress={() => setKategori(secenek)} />
          ))}
        </View>
      </View>
      <View style={stil.kart}>
        <Text style={stil.araBaslik}>Konum</Text>
        {konum && <Mesaj>{adres || 'Adres bulunamadı. GPS koordinatları kayda eklenecek.'}{'\n'}{konum.latitude.toFixed(5)}, {konum.longitude.toFixed(5)}</Mesaj>}
        <Buton baslik={islem === 'konum' ? 'Konum alınıyor…' : konum ? 'Konumu yenile' : 'GPS konumunu al'}
          renk={renk.lacivert} disabled={!!islem} onPress={konumAl} />
      </View>
      <Buton baslik={islem === 'kayit' ? 'Kaydediliyor…' : 'Bildirimi kaydet'} renk={renk.mercan} disabled={!!islem} onPress={kaydet} />
    </Ekran>
  );
}
