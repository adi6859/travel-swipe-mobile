import React, { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, Button, ActivityIndicator } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import SwipeCard from "../components/SwipeCard";
import { fetchDestinations, fetchItinerary, Destination } from "../api";

type Props = NativeStackScreenProps<RootStackParamList, "Swipe">;

export default function SwipeScreen({ route, navigation }: Props) {
  const user = route.params.user;
  const [loading, setLoading] = useState(true);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchDestinations();
        setDestinations(data);
      } catch (e) {
        console.warn(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const current = useMemo(() => destinations[index], [destinations, index]);

  const onLike = () => {
    if (current) setLiked((prev) => [...prev, current.name]);
    setIndex((i) => i + 1);
  };

  const onDislike = () => setIndex((i) => i + 1);

  const planTrip = async () => {
    const destination =
      liked[liked.length - 1] ||
      current?.name ||
      destinations[0]?.name ||
      "Bali";

    try {
      const itinerary = await fetchItinerary(destination);
      navigation.navigate("Itinerary", { destination, itinerary });
    } catch (e) {
      console.warn(e);
      alert("Failed to generate itinerary");
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Loading destinations…</Text>
      </View>
    );
  }

  if (!current && index >= destinations.length) {
    return (
      <View style={styles.center}>
        <Text style={{ marginBottom: 10 }}>No more cards</Text>
        <Button title="Generate itinerary" onPress={planTrip} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {current ? (
        <View style={styles.cardWrap}>
          <SwipeCard
            title={current.name}
            image={current.image}
            onSwipeLeft={onDislike}
            onSwipeRight={onLike}
          />
        </View>
      ) : null}
      <View style={styles.controls}>
        <Button title="Dislike" onPress={onDislike} />
        <Button title="Like" onPress={onLike} />
        <Button title="Plan Trip" onPress={planTrip} />
      </View>
      <Text style={styles.meta}>Liked: {liked.join(", ") || "—"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  cardWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  controls: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 12 },
  meta: { textAlign: "center", color: "#666" }
});
