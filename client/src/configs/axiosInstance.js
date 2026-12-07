
import axios from "axios";

const axiosJWT = axios.create();

axiosJWT.interceptors.request.use(
  async (config) => {
    const currentDate = new Date();

    const expire = localStorage.getItem("expire");
    const token = localStorage.getItem("token");

    if (Number(expire) * 1000 < currentDate.getTime()) {
      const response = await axios.get(
        `${import.meta.env.VITE_BASEURL}/token`,
        {
          withCredentials: true
        }
      );

      const newToken = response.data.accessToken;

      localStorage.setItem("token", newToken);

      config.headers.Authorization = `Bearer ${newToken}`;
      
      return config;
    }

    config.headers.Authorization = `Bearer ${token}`;

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosJWT;