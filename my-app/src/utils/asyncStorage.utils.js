import AsyncStorage from '@react-native-async-storage/async-storage';

export const setStorageItem = async (key, item) => {
  try {
    await AsyncStorage.setItem(key, item);
  } catch (error) {
    return error;
  }
};

export const getStorageItem = async (key) => {
  try {
    return await AsyncStorage.getItem(key);
  } catch (error) {
    return error;
  }
};

export const removeStorageItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.log(error);
  }
};