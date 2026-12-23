import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import "./global.css";
import { Providers } from "./providers";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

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
	metadataBase: new URL(SITE_URL),
	title: { default: SITE_TITLE, template: "%s | Sujal Gupta" },
	description: SITE_DESCRIPTION,
	authors: [{ name: "Sujal Gupta", url: SITE_URL }],
	alternates: { canonical: "/" },
	icons: { icon: "/favicon.svg" },
	other: { "google-adsense-account": "ca-pub-4249774356160773" },
	openGraph: {
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		type: "website",
		url: "/",
		siteName: "Sujal Gupta",
		locale: "en_US",
	},
	twitter: { card: "summary_large_image" },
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
