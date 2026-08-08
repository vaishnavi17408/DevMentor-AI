import api from "../api/axios";

export const generateRoadmap = async (targetRole) => {
  const response = await api.post("/career/roadmap", {
    target_role: targetRole,
  });

  return response.data;
};