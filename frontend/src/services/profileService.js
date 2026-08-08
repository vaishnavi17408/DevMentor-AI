import api from "../api/axios";

// Get Logged-in User Profile
export const getProfile = async () => {
  const token = localStorage.getItem("token");

  const response = await api.get("/profile/", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  console.log("Profile API Response:", response.data);

  return response.data.user;
};

// Update Profile
export const updateProfile = async (data) => {
  const token = localStorage.getItem("token");

  const response = await api.put(
    "/profile/update",
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};