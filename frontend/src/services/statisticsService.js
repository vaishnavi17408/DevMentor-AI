import api from "../api/axios";

export const getStatistics = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/statistics/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data.statistics;
};