import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import "./global.css";
import { Providers } from "./providers";

/* Display: Inter Tight, a clean tight grotesk for headlines. Accent: Instrument Serif italic, used sparingly for emphasis words. */
const display = Inter_Tight({
	subsets: ["latin"], // variable font: one file covers every weight
	variable: "--nf-display",
	display: "swap",
});

const accent = Instrument_Serif({
	subsets: ["latin"],
	weight: "400",
	style: ["italic"],
	variable: "--nf-accent",
	display: "swap",
});

const body = Geist({
	subsets: ["latin"],
	variable: "--nf-body",
	display: "swap",
});

const mono = Geist_Mono({
	subsets: ["latin"],
	variable: "--nf-mono",
	display: "swap",
});

export const metadata: Metadata = {
	title: "Sujal Gupta — Full-Stack & DevOps Engineer",
	description:
		"Sujal Gupta is a full-stack & DevOps engineer in Kathmandu building Next.js products, Spring Boot services and the Kubernetes infrastructure they run on.",
	keywords: ["Sujal Gupta", "Full-Stack Developer", "DevOps Engineer", "Spring Boot", "Kubernetes", "Next.js", "React", "GenAI", "Portfolio"],
	authors: [{ name: "Sujal Gupta" }],
	icons: { icon: "/favicon.svg" },
	other: { "google-adsense-account": "ca-pub-4249774356160773" },
	openGraph: {
		title: "Sujal Gupta — Full-Stack & DevOps Engineer",
		description: "From the interface down to the cluster.",
		type: "website",
		url: "https://sujal-gupta.netlify.app",
	},
};

export const viewport: Viewport = {
	themeColor: "#0b0b0a",
	colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en" className={`dark ${display.variable} ${accent.variable} ${body.variable} ${mono.variable}`}>
			<body>
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
