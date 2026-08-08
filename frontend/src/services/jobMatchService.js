import api from "../api/axios";

export const matchJob = async (jobDescription) => {
  const token = localStorage.getItem("token");

  const response = await api.post(
    "/job-match/",
    {
      job_description: jobDescription,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};