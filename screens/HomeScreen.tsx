// screens/HomeScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { MenuItem } from "../types/MenuItem";

export default function HomeScreen() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const navigation = useNavigation();

  const totalItems = menu.length;
  const averagePrice =
    totalItems > 0
      ? menu.reduce((sum, item) => sum + item.price, 0) / totalItems
      : 0;

  return (
    <View style={styles.container}>
      <FlatList
        data={menu}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            <Text style={styles.price}>R{item.price}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No dishes yet.</Text>}
      />

      <Text style={styles.summary}>
        {totalItems} Total items{"\n"}Average price: R{averagePrice.toFixed(2)}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AddDish", { setMenu } as any)}
      >
        <Text style={styles.buttonText}>Add New Dish</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#888", marginTop: 8 }]}
        onPress={() => navigation.navigate("Filter", { menu } as any)}
      >
        <Text style={styles.buttonText}>Filter by Course</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  card: {
    backgroundColor: "#F4F7FF",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  name: { fontWeight: "bold", fontSize: 16 },
  desc: { color: "#555", marginVertical: 4 },
  price: { fontWeight: "bold", alignSelf: "flex-end" },
  summary: { marginVertical: 10, textAlign: "center" },
  empty: { textAlign: "center", color: "#999", marginVertical: 20 },
  button: {
    backgroundColor: "#4F8EF7",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
