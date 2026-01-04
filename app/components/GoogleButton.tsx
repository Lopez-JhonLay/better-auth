"use client";

import { createAuthClient } from "better-auth/client";

const authClient = createAuthClient();

export default function SignIn() {
	const loginGoogle = async () => {
		await authClient.signIn.social({ provider: "google" });
	};

	return <button onClick={loginGoogle}>Sign in with Google</button>;
}
