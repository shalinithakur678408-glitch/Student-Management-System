import axiosInstance from "./axiosInstance";

export const loginUser = (data) => {
  return axiosInstance.post("/auth/login", data);
};

export const getCurrentUser = () => {
  return axiosInstance.get("/auth/me");
};

export const updateCurrentUser = (data) => {
  return axiosInstance.put("/auth/me", data);
};