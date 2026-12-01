import axios from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
});

console.log("API URL:", import.meta.env.VITE_BASE_URL);

axiosInstance.interceptors.request.use((config) => {

    const token = localStorage.getItem("token"); //token read
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; //req ke harder m token attech
    }
    return config;
});

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.dispatchEvent(new Event("lms:unauthorized"));
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;

