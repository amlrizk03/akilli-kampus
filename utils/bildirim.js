export const kategoriler = ['Altyapı', 'Elektrik', 'İnternet', 'Temizlik', 'Donanım', 'Diğer'];
export const durumlar = ['Beklemede', 'İşlemde', 'Çözüldü'];
export const kategoriRenkleri = {
  Altyapı: '#4338A3', Elektrik: '#A04B00', İnternet: '#146297',
  Temizlik: '#17684B', Donanım: '#8C356A', Diğer: '#684357',
};

export function tarihMetni(tarih) {
  return new Date(tarih).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' });
}

export function haritaBaglantisi({ latitude, longitude }) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(latitude + ',' + longitude);
}
