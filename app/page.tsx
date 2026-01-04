import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { signOutAction } from "./action/auth";

import SignIn from "./components/GoogleButton";

export default async function Home() {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session) {
		return (
			<div className="flex flex-col items-center justify-center h-screen gap-4">
				<h1 className="text-4xl font-bold">Cosden Solutions</h1>
				<div className="flex gap-4 mt-8">
					<button>
						<a href="/signup">Sign Up</a>
					</button>
					<button>
						<a href="/signin">Sign In</a>
					</button>
					<SignIn />
				</div>
			</div>
		);
	}

	return (
		<div className="flex flex-col items-center justify-center h-screen gap-4">
			<h1 className="text-4xl font-bold">Cosden Solutions</h1>
			<div className="mt-8 text-center">
				<p className="text-lg mb-4">User ID: {session.user.id}</p>
				<p className="text-lg mb-4">Welcome, {session.user.name}</p>
				<form action={signOutAction}>
					<button>Logout</button>
				</form>
			</div>
		</div>
	);
}
