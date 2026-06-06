import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { stories } from "../data/stories";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Интерактивные истории
      </Text>

      <FlatList
        data={stories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push(`/story?id=${item.id}`)}
            style={{
              backgroundColor: "#e5e5e5",
              padding: 20,
              borderRadius: 15,
              marginBottom: 15,
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: "bold" }}>
              {item.title}
            </Text>

            <Text style={{ marginTop: 5 }}>
              {item.description}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}