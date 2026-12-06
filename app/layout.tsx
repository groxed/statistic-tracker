"use client";

import { ToastNotification } from "@/components/ui/notification";
import "./globals.css";
import { useNotification } from "./hooks";

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const { notification, showNotification } = useNotification();

	return (
		<html lang="en">
			<body>
				<div
					className="min-h-screen bg-[#09090b] text-[#fafafa] flex flex-col font-sans select-none"
					id="applet-viewport"
				>
					{notification.type && (
						<ToastNotification notification={notification} />
					)}

					{children}
				</div>
			</body>
		</html>
	);
}
