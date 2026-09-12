import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./global.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
	title: "Sujal Gupta | Full-Stack & DevOps Engineer",
	description: "Portfolio of Sujal Gupta — Full-Stack & DevOps Engineer specializing in MERN, Spring Boot, Kubernetes, and GenAI. Building scalable, intelligent & high-performance applications.",
	keywords: ["Sujal Gupta", "Full-Stack Developer", "DevOps Engineer", "MERN Stack", "Spring Boot", "Kubernetes", "Next.js", "React", "GenAI", "Portfolio"],
	authors: [{ name: "Sujal Gupta" }],
	icons: {
		icon: "/favicon.svg",
	},
	openGraph: {
		title: "Sujal Gupta | Full-Stack & DevOps Engineer",
		description: "Building Scalable, Intelligent & High-Performance Applications",
		type: "website",
		url: "https://sujal-gupta.netlify.app",
	},
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<head>
				<link
					rel="preconnect"
					href="https://fonts.googleapis.com"
				/>
				<link
					rel="preconnect"
					href="https://fonts.gstatic.com"
					crossOrigin="anonymous"
				/>
				<link
					href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Outfit:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap"
					rel="stylesheet"
				/>
			</head>
			<body style={{ fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
				<Providers>
					{children}
				</Providers>
			</body>
		</html>
	);
}
