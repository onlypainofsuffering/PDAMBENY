"use client";
import { useState } from "react";

export default function RegisterAdmin() {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [nama, setNama] = useState<string>("");
    const [noTelepon, setNoTelepon] = useState<string>("");

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();
        try {
            // prepare request data
            const request = {
                username: username,
                password: password,
                nama: nama,
                no_telepon: noTelepon,
            };
            // prepare url and add
            const url = `${process.env.NEXT_PUBLIC_BASE_URL}/admin/register`;
            //send request
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-API-KEY": process.env.NEXT_PUBLIC_APP_KEY || "",
                },
                body: JSON.stringify(request),
            });
            if (!response.ok) {
                alert("Gagal melakukan registrasi admin.");
            }
            const responseData = await response.json();
            const message = responseData.message || "Registrasi admin berhasil.";
            alert(message);
        } catch (error) {
            console.error("Error during admin registration:", error);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md w-80 space-y-4">
                <h2 className="text-xl font-bold text-center">Register Admin</h2>

                <input
                    type="text"
                    placeholder="Username"
                    className="w-full border rounded px-3 py-2"
                    onChange={(e) => setUsername(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border rounded px-3 py-2"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Nama"
                    className="w-full border rounded px-3 py-2"
                    onChange={(e) => setNama(e.target.value)}
                />

                <input
                    type="tel"
                    placeholder="No. Telepon"
                    className="w-full border rounded px-3 py-2"
                    onChange={(e) => setNoTelepon(e.target.value)}
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                    Daftar
                </button>
            </form>
        </div>
    );
}
