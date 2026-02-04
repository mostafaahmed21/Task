"use client";
import axios from "axios";
import React from "react";
import { login } from "@/services/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        try {
        const res = await login(formData);
        localStorage.setItem("token", res.data.data.token);
        router.push("/dashboard");
        } catch (error) {
        if (axios.isAxiosError(error)) {
            alert(error.response?.data?.message || "Error");
        } else {
            alert("Unexpected Error");
        }
}
    };

    return (
        <div className="page">
        <form className="form" onSubmit={handleSubmit}>
            <h1>Login</h1>

            <input
            name="email"
            type="email"
            placeholder="Email"
            required
            />
            <input
            name="password"
            type="password"
            placeholder="Password"
            required
            />

            <button>Login</button>
        </form>
        </div>
    );
}