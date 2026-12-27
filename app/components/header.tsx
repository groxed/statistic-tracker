"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
	{ name: "Home", href: "/" },
	{ name: "Stock", href: "/stock" },
];

export function Header() {
	const pathname = usePathname();

	return (
		<header className="border-b border-gray-200">
			<div className="mx-auto flex items-center justify-between px-10 py-4">
				<nav aria-label="Main Navigation">
					<ul className="flex items-center gap-6">
						{navLinks.map((link) => {
							const isActive = pathname === link.href;
							return (
								<li key={link.href}>
									<Link
										href={link.href}
										className={`text-xl font-medium transition-colors ${
											isActive
												? "text-zinc-100"
												: "text-zinc-400 hover:text-zinc-300"
										}`}
									>
										{link.name}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>
			</div>
		</header>
	);
}
