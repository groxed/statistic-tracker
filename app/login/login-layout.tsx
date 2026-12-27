"use client";

import { useRouter } from "next/navigation";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { login } from "@/lib/actions/login";

const initialState = {
	error: null,
	success: false,
};

export function LoginLayout() {
	const router = useRouter();
	const [password, setPassword] = useState("");

	async function handleLogin() {
		const response = await login({ password });

		if (!response.success) {
			return response;
		}

		router.replace("/");
		router.refresh();
		return {
			error: null,
			success: true,
		};
	}

	const [state, submitAction, isPending] = useActionState(
		handleLogin,
		initialState,
	);

	return (
		<main className="mx-auto max-w-sm p-8">
			<form action={submitAction} className="space-y-4">
				<h1 className="text-2xl font-bold">Login</h1>

				<div className="flex flex-col items-center gap-4">
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="Enter password"
						autoComplete="current-password"
						required
						className="w-full rounded border p-3"
					/>
					{state.error && <p className="text-red-500">{state.error}</p>}
					<Button disabled={isPending} type="submit" size="lg">
						{isPending && <Spinner data-icon="inline-start" />}
						Login
					</Button>
				</div>
			</form>
		</main>
	);
}
