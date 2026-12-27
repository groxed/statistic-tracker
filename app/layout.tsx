"use client";

import { ToastNotification } from "@/components/ui/notification";
import "./globals.css";
import { useNotification } from "./hooks";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const { notification, showNotification } = useNotification();

	return (
		<html lang="en" className={cn("font-sans", geist.variable)}>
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
