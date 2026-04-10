const apiClient = async (endpoint: string, options: RequestInit = {}) => {
  const baseUrl = process.env.EXPO_PUBLIC_API_URL; // Cambia esto a tu URL base
  const url = `${baseUrl}${endpoint}`;
  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "API request failed");
    }
    return await response.json();
  } catch (error) {
    console.error("API request error:", error);
    throw error;
  }
};

export default apiClient;
