import axios from "axios";

const API = axios.create({
    baseURL: "https://tinytales.trendline.marketing/api",
    headers: {
        Accept: "application/json",
    },
    });

    export const register = (data: FormData) =>
    API.post("/auth/register", data);

    export const login = (data: FormData) =>
    API.post("/auth/login", data);

    export const verifyEmail = (code: string, token: string) =>
    API.post(
        "/auth/verify-email",
        { code },
        {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        }
    );

    export const getUserData = (token: string) =>
    API.get("/auth/user-data", {
        headers: {
        Authorization: `Bearer ${token}`,
        },
    });