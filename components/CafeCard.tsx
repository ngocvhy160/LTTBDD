import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Cafe } from '../types';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
}

export default function CafeCard({ cafe, liked, onToggleLike }: CafeCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.name}>{cafe.name}</Text>
        <Text style={styles.address}>{cafe.address}</Text>
        <Text style={styles.rating}>Đánh giá: {cafe.rating} ★</Text>
      </View>
      <Pressable
        style={[styles.button, liked && styles.buttonLiked]}
        onPress={onToggleLike}
      >
        <Text style={[styles.buttonText, liked && styles.buttonTextLiked]}>
          {liked ? 'Đã thích' : 'Thích'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  info: {
    flex: 1,
    paddingRight: 12,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
  },
  address: {
    fontSize: 14,
    color: '#6e6e73',
    marginTop: 2,
  },
  rating: {
    fontSize: 13,
    marginTop: 4,
    fontWeight: '600',
  },
  button: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d1d6',
  },
  buttonLiked: {
    backgroundColor: '#ff3b30',
    borderColor: '#ff3b30',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  buttonTextLiked: {
    color: '#ffffff',
  },
});