import AsyncStorage from "@react-native-async-storage/async-storage";

export const storage = {
  set: async (key: string, value: any) => {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },

  get: async (key: string) => {
    const data = await AsyncStorage.getItem(key);

    if (!data) return null;

    return JSON.parse(data);
  },

  remove: async (key: string) => {
    await AsyncStorage.removeItem(key);
  },
};