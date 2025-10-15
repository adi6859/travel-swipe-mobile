import React, { useRef } from "react";
import { Animated, PanResponder, StyleSheet, Text, View, Image } from "react-native";

type Props = {
  title: string;
  image?: string;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
};

export default function SwipeCard({ title, image, onSwipeLeft, onSwipeRight }: Props) {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
      onPanResponderRelease: (_, { dx }) => {
        if (dx > 120) {
          Animated.timing(pan, { toValue: { x: 500, y: 0 }, duration: 180, useNativeDriver: false }).start(() => {
            onSwipeRight();
            pan.setValue({ x: 0, y: 0 });
          });
        } else if (dx < -120) {
          Animated.timing(pan, { toValue: { x: -500, y: 0 }, duration: 180, useNativeDriver: false }).start(() => {
            onSwipeLeft();
            pan.setValue({ x: 0, y: 0 });
          });
        } else {
          Animated.spring(pan, { toValue: { x: 0, y: 0 }, useNativeDriver: false }).start();
        }
      }
    })
  ).current;

  return (
    <Animated.View style={[styles.card, pan.getLayout()]} {...panResponder.panHandlers}>
      {image ? <Image source={{ uri: image }} style={styles.image} /> : <View style={[styles.image, styles.placeholder]} />}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.hint}>Swipe → like | ← dislike</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 320, height: 440, backgroundColor: "#fff",
    borderRadius: 16, padding: 16, elevation: 5, shadowOpacity: 0.15, shadowRadius: 10
  },
  image: { width: "100%", height: 280, borderRadius: 12, backgroundColor: "#eee", marginBottom: 12 },
  placeholder: { justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, fontWeight: "700" },
  hint: { marginTop: 8, color: "#777" }
});
