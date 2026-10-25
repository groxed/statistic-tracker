"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const router = useRouter();

	async function handleLogin(e: React.FormEvent) {
		e.preventDefault();
		setError("");

		const response = await fetch("/api/login", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ password }),
		});

		if (!response.ok) {
			setError("Incorrect password");
			return;
		}

		router.replace("/");
		router.refresh();
	}

	return (
		<main className="mx-auto max-w-sm p-8">
			<form onSubmit={handleLogin} className="space-y-4">
				<h1 className="text-2xl font-bold">Login</h1>

				<input
					type="password"
					value={password}
					onChange={(e) => setPassword(e.target.value)}
					placeholder="Enter password"
					autoComplete="current-password"
					required
					className="w-full rounded border p-3"
				/>

				{error && <p className="text-red-500">{error}</p>}

				<button
					type="submit"
					className="w-full rounded bg-black p-3 text-white"
				>
					Login
				</button>
			</form>
		</main>
	);
}
