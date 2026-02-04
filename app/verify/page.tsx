"use client";
import axios from "axios";
import React from "react";
import { verifyEmail } from "@/services/auth";
import { useRouter } from "next/navigation";

export default function VerifyPage() {
    const router = useRouter();

    const handleVerify = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const code = formData.get("code") as string;
        const token = localStorage.getItem("token");

        if (!token) return alert("No token found");

        try {
        await verifyEmail(code, token);
        router.push("/login");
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
        <form className="form" onSubmit={handleVerify}>
            <h1>Verify Account</h1>

            <input
            name="code"
            placeholder="123456"
            required
            />

            <button>Verify</button>
        </form>
        </div>
    );
}