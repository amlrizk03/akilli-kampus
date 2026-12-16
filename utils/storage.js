import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';

const ANAHTAR = 'kampus_bildirimleri';
const DIZIN = FileSystem.documentDirectory && FileSystem.documentDirectory + 'bildirimler/';
let sonIslem = Promise.resolve();

function sirala(islem) {
  const sonuc = sonIslem.then(islem);
  sonIslem = sonuc.catch(() => {});
  return sonuc;
}

export async function bildirimleriGetir() {
  const veri = await AsyncStorage.getItem(ANAHTAR);
  return veri ? JSON.parse(veri) : [];
}

export async function bildirimGetir(id) {
  return (await bildirimleriGetir()).find((bildirim) => bildirim.id === id);
}

export async function fotografKaydet(uri, id, dosyaAdi) {
  if (!DIZIN) throw new Error('Fotoğraf depolama alanı kullanılamıyor.');
  await FileSystem.makeDirectoryAsync(DIZIN, { intermediates: true });
  const uzanti = (dosyaAdi || uri).match(/\.(jpe?g|png|webp|heic|heif|gif)(?:\?|$)/i)?.[1] || 'jpg';
  const hedef = DIZIN + id + '.' + uzanti.toLowerCase();
  try {
    await FileSystem.copyAsync({ from: uri, to: hedef });
    return hedef;
  } catch (error) {
    await fotografSil(hedef).catch(() => {});
    throw error;
  }
}

async function fotografSil(uri) {
  if (DIZIN && uri?.startsWith(DIZIN)) {
    await FileSystem.deleteAsync(uri, { idempotent: true });
  }
}

export function bildirimKaydet(bildirim, dosyaAdi) {
  return sirala(async () => {
    const liste = await bildirimleriGetir();
    if (liste.some(({ id }) => id === bildirim.id)) throw new Error('Bu bildirim zaten kayıtlı.');
    const fotograf = await fotografKaydet(bildirim.fotograf, bildirim.id, dosyaAdi);
    try {
      await AsyncStorage.setItem(ANAHTAR, JSON.stringify([{ ...bildirim, fotograf }, ...liste]));
    } catch (error) {
      await fotografSil(fotograf).catch(() => {});
      throw error;
    }
  });
}

export function bildirimGuncelle(id, durum) {
  return sirala(async () => {
    const liste = await bildirimleriGetir();
    const bildirim = liste.find((kayit) => kayit.id === id);
    if (!bildirim) throw new Error('Bildirim bulunamadı.');
    const guncel = { ...bildirim, durum };
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste.map((kayit) => kayit.id === id ? guncel : kayit)));
    return guncel;
  });
}

export function bildirimSil(id) {
  return sirala(async () => {
    const liste = await bildirimleriGetir();
    const kayit = liste.find((bildirim) => bildirim.id === id);
    if (!kayit) return;
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste.filter((bildirim) => bildirim.id !== id)));
    try {
      await fotografSil(kayit.fotograf);
    } catch (error) {
      await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste));
      throw error;
    }
  });
}
