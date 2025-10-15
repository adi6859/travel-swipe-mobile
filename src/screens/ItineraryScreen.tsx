import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Button, Alert } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";
import { postBooking } from "../api";

type Props = NativeStackScreenProps<RootStackParamList, "Itinerary">;

export default function ItineraryScreen({ route }: Props) {
  const { destination, itinerary } = route.params;
  const [booking, setBooking] = useState<{ booking_id: string; status: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const bookAll = async () => {
    setBusy(true);
    try {
      const res = await postBooking(destination);
      setBooking({ booking_id: res.booking_id || res.BookingID || res.bookingId, status: res.status || "Confirmed" });
      Alert.alert("Booked!", `Confirmation: ${res.booking_id || res.BookingID || res.bookingId}`);
    } catch (e) {
      console.warn(e);
      Alert.alert("Booking failed", "Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Trip to {itinerary?.destination || destination}</Text>
      {itinerary?.days?.map((d: string, i: number) => (
        <View style={styles.day} key={i}>
          <Text style={styles.dayTitle}>Day {i + 1}</Text>
          <Text>{d}</Text>
        </View>
      ))}

      <View style={{ height: 8 }} />
      <Button title={busy ? "Booking…" : "Book All (Mock)"} onPress={bookAll} disabled={busy} />
      {booking ? (
        <Text style={styles.confirm}>Status: {booking.status} · ID: {booking.booking_id}</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  day: { marginBottom: 12, backgroundColor: "#f6f6f6", padding: 10, borderRadius: 10 },
  dayTitle: { fontWeight: "700", marginBottom: 6 },
  confirm: { marginTop: 12, textAlign: "center", color: "#0a7" }
});
