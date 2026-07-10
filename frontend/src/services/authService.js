import api from "../api/axios";

export const login = async (credentials) => {
    const response = await api.post(
        "accounts/login/",
        credentials
    );

    return response.data;
};