"use client";

import React, { useEffect, useState } from "react";
import { getUserData } from "@/services/auth";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const [name, setName] = useState("");
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
        router.push("/login");
        return;
        }

        getUserData(token)
        .then((res) => {
            setName(res.data.data.name);
        })
        .catch(() => {
            router.push("/login");
        });
    }, [router]);

    return (
        <div className="page">
        <div className="form">
            <h1>Welcome, {name}</h1>
        </div>
        </div>
    );
}