import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';

export default function useBildirimVerisi(oku, id) {
  const [veri, setVeri] = useState(undefined);
  const [hata, setHata] = useState(false);

  useFocusEffect(useCallback(() => {
    let aktif = true;
    setHata(false);
    oku(id).then((sonuc) => {
      if (aktif) setVeri(sonuc ?? null);
    }).catch(() => {
      if (aktif) setHata(true);
    });
    return () => { aktif = false; };
  }, [oku, id]));

  return { veri, setVeri, hata };
}
