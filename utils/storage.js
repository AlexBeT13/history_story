import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveProgress(storyId, sceneId) {
  await AsyncStorage.setItem(`progress_${storyId}`, sceneId);
}

export async function loadProgress(storyId) {
  return await AsyncStorage.getItem(`progress_${storyId}`);
}

export async function clearProgress(storyId) {
  await AsyncStorage.removeItem(`progress_${storyId}`);
}