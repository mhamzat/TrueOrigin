import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "TrueOrigin — Geopolitical Provenance Scanner",
	description:
		"Scan a barcode to audit where your food was really grown, using public trade data.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<header className="border-b border-card-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
					<div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
						<Link href="/" className="text-lg font-semibold tracking-tight">
							True<span className="text-accent">Origin</span>
						</Link>
						<nav className="flex gap-4 text-sm text-foreground/70">
							<Link href="/" className="hover:text-accent transition-colors">
								Scan
							</Link>
							<Link
								href="/demo"
								className="hover:text-accent transition-colors"
							>
								Demo
							</Link>
						</nav>
					</div>
				</header>
				<main className="mx-auto max-w-lg px-4 py-6">{children}</main>
			</body>
		</html>
	);
}
