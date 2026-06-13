import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("Token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,

    async (error) => {

        console.log("Interceptor triggered");
        console.log(error.response?.status);        

        if (error.response?.status === 401) {

            const refresh = localStorage.getItem("RefreshToken");

            const res = await axios.post(
                "http://127.0.0.1:8000/user/token/refresh/",
                {
                    refresh
                }
            );
            console.log("New token received:", res.data);
            localStorage.setItem("Token", res.data.access);

            error.config.headers.Authorization =
                `Bearer ${res.data.access}`;

            return axios(error.config);
        }

        return Promise.reject(error);
    }
);

export default api;