import { useRef } from 'react';
import { View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { kategoriRenkleri } from '../utils/bildirim';
import { renk } from './ui';

export default function KonumHaritasi({ bildirimler, genis = false }) {
  const harita = useRef(null);
  const koordinatlar = bildirimler.map(({ konum }) => konum);
  const ilkBolge = { ...koordinatlar[0], latitudeDelta: 0.005, longitudeDelta: 0.005 };

  function sigdir() {
    const { current } = harita;
    if (koordinatlar.length < 2 || koordinatlar.every(({ latitude, longitude }) =>
      latitude === ilkBolge.latitude && longitude === ilkBolge.longitude)) return;
    current?.fitToCoordinates(koordinatlar, {
      edgePadding: { top: 52, right: 45, bottom: 52, left: 45 }, animated: false,
    });
  }

  return (
    <View style={{ height: genis ? 420 : 230, overflow: 'hidden', borderRadius: 16, backgroundColor: renk.lavanta }}>
      <MapView ref={harita} initialRegion={ilkBolge} onMapReady={sigdir} style={{ flex: 1 }}>
        {bildirimler.map(({ id, baslik, kategori, konum }) => (
          <Marker key={id} identifier={id} coordinate={konum} title={baslik} description={kategori}
            pinColor={kategoriRenkleri[kategori] || renk.indigo} />
        ))}
      </MapView>
    </View>
  );
}
