import { Pressable, Text } from 'react-native';
import { renk as palet } from './ui';

export default function Buton({ baslik, onPress, renk = palet.indigo, disabled = false }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: renk, opacity: disabled ? 0.55 : pressed ? 0.8 : 1,
        minHeight: 48, justifyContent: 'center', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12,
      })}>
      <Text style={{ textAlign: 'center', fontSize: 16, fontWeight: '800', color: renk === palet.mercan ? palet.lacivert : palet.beyaz }}>
        {baslik}
      </Text>
    </Pressable>
  );
}
