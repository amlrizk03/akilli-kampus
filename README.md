# Akıllı Kampüs

Kampüs sorunlarını fotoğraf ve GPS konumuyla kaydeden Türkçe Android/iOS uygulaması. Expo SDK 58, Expo Router ve JavaScript kullanır. Bildirimler AsyncStorage'da, fotoğraflar uygulamanın belge dizinindeki `bildirimler/` klasöründe saklanır. Paylaş düğmesi, bildirim metnini ve Google Maps bağlantısını telefonun paylaşım menüsünde açar.

## Özellikler

- Expo Router ile ana ekran, bildirim formu, arama ve kategori filtreli liste, detay ve kampüs haritası.
- Expo ImagePicker ile kamera ve galeri, Expo Location ile GPS ve adres çözümleme, Expo Haptics ile kayıt geri bildirimi.
- AsyncStorage ve Expo FileSystem Legacy ile kalıcı kayıt ve fotoğraf, onaylı silme.
- React Native Maps ile kategori renkli işaretçiler, kalıcı durum güncelleme ve Google Maps bağlantılı paylaşım.

## Expo Go ile çalıştırma

1. Proje klasöründe PowerShell açın. Bağımlılıklar henüz kurulu değilse `npm ci` çalıştırın.
2. Sürümleri denetlemek için `npx expo install --check` çalıştırın.
3. Telefon ve bilgisayar aynı ağdayken `npx expo start --go` çalıştırın.
4. SDK 58 uyumlu Expo Go ile QR kodunu açın. Aynı ağda bağlantı kurulamıyorsa `npx expo start --go --tunnel` deneyin.

[Expo Go sürüm uyumluluğu](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/)

