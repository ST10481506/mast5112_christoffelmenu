// screens/FilterScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { MenuItem } from "../types/MenuItem";

export default function FilterScreen() {
  const route = useRoute();
  const { menu } = route.params as { menu: MenuItem[] };
  const [selectedCourse, setSelectedCourse] = useState("Starters");

  const filtered = menu.filter((item) =>
    item.course.toLowerCase().includes(selectedCourse.toLowerCase())
  );

  const courses = ["Starters", "Mains", "Desserts"];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filter by Course</Text>

      <View style={styles.row}>
        {courses.map((course) => (
          <TouchableOpacity
            key={course}
            style={[
              styles.filterButton,
              selectedCourse === course && styles.selected,
            ]}
            onPress={() => setSelectedCourse(course)}
          >
            <Text
              style={[
                styles.filterText,
                selectedCourse === course && { color: "#fff" },
              ]}
            >
              {course}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.desc}>{item.description}</Text>
            <Text style={styles.price}>R{item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  filterButton: {
    borderWidth: 1,
    borderColor: "#4F8EF7",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  selected: { backgroundColor: "#4F8EF7" },
  filterText: { color: "#4F8EF7", fontWeight: "bold" },
  card: {
    backgroundColor: "#F4F7FF",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  name: { fontWeight: "bold" },
  desc: { color: "#555" },
  price: { fontWeight: "bold", alignSelf: "flex-end" },
});
