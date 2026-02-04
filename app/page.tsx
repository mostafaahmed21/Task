"use client";
import React from "react";
import axios from "axios";
import { register } from "@/services/auth";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const router = useRouter();

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        formData.append("type", "client");
        formData.append("fcm_token", "test");

        try {
        const res = await register(formData);
        localStorage.setItem("token", res.data.data.token);
        router.push("/verify");
        } catch (error) {
        if (axios.isAxiosError(error)) {
            alert(error.response?.data?.message || "Register Error");
        } else {
            alert("Unexpected Error");
        }
        }
    };

    return (
        <div className="page">
        <form className="form" onSubmit={handleSubmit}>
            <h1>Register</h1>

            <input name="name" placeholder="Name" required />
            <input name="email" placeholder="Email" type="email" required />
            <input name="mobile" placeholder="Mobile" required />
            <input name="mobile_country_code" defaultValue="971" />
            <input name="password" placeholder="Password" type="password" required />
            <input name="password_confirmation" placeholder="Confirm Password" type="password" required/>
            
            <button>Register</button>
        </form>
        </div>
    );
}