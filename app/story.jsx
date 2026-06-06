import { View, Text, TouchableOpacity, ImageBackground } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { stories } from "../data/stories";
import { useState, useEffect } from "react";
import {
  saveProgress,
  loadProgress,
  clearProgress,
} from "../utils/storage";

export default function StoryScreen() {
  const { id } = useLocalSearchParams();

  const story = stories.find((item) => item.id === id);
  const [currentScene, setCurrentScene] = useState(story?.startScene);

  useEffect(() => {
    async function getProgress() {
      const savedScene = await loadProgress(id);

      if (savedScene) {
        setCurrentScene(savedScene);
      }
    }

    getProgress();
  }, []);

  if (!story) {
    return (
      <View style={{ flex: 1, padding: 20 }}>
        <Text>История не найдена</Text>

        <TouchableOpacity onPress={() => router.back()}>
          <Text>Назад</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const scene = story.scenes[currentScene];
  const totalScenes = Object.keys(story.scenes).length;
  const currentIndex = Object.keys(story.scenes).indexOf(currentScene) + 1;

  return (
    <ImageBackground
      source={require("../assets/background.jpg")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(0,0,0,0.45)",
          padding: 20,
          justifyContent: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 28,
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          {story.title}
        </Text>

        <Text
          style={{
            color: "white",
            fontSize: 22,
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: 20,
          }}
        >
          {scene.text}
        </Text>

        <Text
          style={{
            color: "#ff3333",
            fontSize: 34,
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: 25,
          }}
        >
          {currentIndex} / {totalScenes}
        </Text>

        {!scene.ending &&
          scene.choices.map((choice, index) => (
            <TouchableOpacity
              key={index}
              onPress={async () => {
                setCurrentScene(choice.next);
                await saveProgress(id, choice.next);
              }}
              style={{
                backgroundColor: "rgba(0,0,0,0.6)",
                padding: 16,
                borderRadius: 15,
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  color: "white",
                  textAlign: "center",
                  fontSize: 16,
                  fontWeight: "bold",
                }}
              >
                {choice.text}
              </Text>
            </TouchableOpacity>
          ))}

        {scene.ending && (
          <>
            <TouchableOpacity
              onPress={async () => {
                setCurrentScene(story.startScene);
                await clearProgress(id);
              }}
              style={{
                backgroundColor: "rgba(0,0,0,0.6)",
                padding: 16,
                borderRadius: 15,
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  color: "white",
                  textAlign: "center",
                  fontWeight: "bold",
                }}
              >
                Начать заново
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.back()}>
              <Text
                style={{
                  color: "white",
                  textAlign: "center",
                  fontWeight: "bold",
                }}
              >
                Назад к историям
              </Text>
            </TouchableOpacity>
          </>
        )}
      </View>
    </ImageBackground>
  );
}