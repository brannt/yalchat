import config from "../config";

export const getModels = async () => {
  const response = await fetch(`${config.BACKEND_URL}/api/chats/models`, {
    method: "GET",
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error("Failed to fetch models");
  }
  return await response.json();
};