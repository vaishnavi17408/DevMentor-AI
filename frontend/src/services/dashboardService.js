import api from "../api/axios";

export const getDashboard = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await api.get("/dashboard/", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // return response.data;
    return response.data.dashboard;

  } catch (error) {
    console.error(
      "Dashboard Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};