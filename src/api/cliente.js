import axios from "axios";

export const api= axios.create ({
    baseURL: 'http://localhost:8080',
    timeout: 5000,
});

api.interceptors.request.use(config => {
    const token = 
    localStorage.getItem("token");
    if (token) {
        config.headers.Authorization=
        `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    respuesta => respuesta,
    error => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            console.error("No autorizado");
        }

        return Promise.reject(error);
    }
);