import * as SecureStore from "expo-secure-store";
import React from "react";

export const saveToken = async (token: string) => {
  try {
    await SecureStore.setItemAsync("authToken", token);
  } catch (error) {
    console.error("Error saving token:", error);
  }
};

export const getToken = async (): Promise<string | null> => {
  try {
    const token = await SecureStore.getItemAsync("authToken");
    return token;
  } catch (error) {
    console.error("Error retrieving token:", error);
    return null;
  }
};

export const deleteToken = async () => {
  try {
    await SecureStore.deleteItemAsync("authToken");
  } catch (error) {
    console.error("Error deleting token:", error);
  }
};

export const useToken = () => {
  const [token, setToken] = React.useState<string | null>(null);

  React.useEffect(() => {
    getToken().then(setToken);
  }, []);

  return token;
};
