import api from "../api/axios";

// ==========================
// Upload Resume
// ==========================

export const uploadResume = async (file) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("No token found. Please login again.");
  }

  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post(
    "/resume/upload",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// ==========================
// Analyze Resume
// ==========================

export const analyzeResume = async (jobDescription = null) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("No token found. Please login again.");
  }

  const payload =
    jobDescription && jobDescription.trim()
      ? { job_description: jobDescription.trim() }
      : {};

  const response = await api.post(
    "/resume/analyze",
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

// ==========================
// Generate AI Feedback
// ==========================

export const generateAIFeedback = async (jobDescription = null) => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("No token found. Please login again.");
  }

  const payload =
    jobDescription && jobDescription.trim()
      ? { job_description: jobDescription.trim() }
      : {};

  const response = await api.post(
    "/resume/generate-ai-feedback",
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};