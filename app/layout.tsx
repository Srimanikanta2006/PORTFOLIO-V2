import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const soriaFont = localFont({
	src: "../public/soria-font.ttf",
	variable: "--font-soria",
});

const vercettiFont = localFont({
	src: "../public/Vercetti-Regular.woff",
	variable: "--font-vercetti",
});

export const metadata: Metadata = {
	metadataBase: new URL("https://psmk2006.vercel.app"),
	title: "P SRIMANIKANTA | psmk2006",
	description:
		"Aspiring Software Engineer with hands-on experience in full-stack development and AI/ML systems.",
	keywords:
		"P SRIMANIKANTA, Software Engineer, React, Next.js, Node.js, Python, TensorFlow, AI/ML, Full-Stack Development",
	authors: [{ name: "P SRIMANIKANTA" }],
	creator: "P SRIMANIKANTA",
	publisher: "P SRIMANIKANTA",
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		title: "P SRIMANIKANTA | psmk2006",
		description:
			"Aspiring Software Engineer with hands-on experience in full-stack development and AI/ML systems.",
		url: "https://psmk2006.vercel.app",
		siteName: "psmk2006",
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "P SRIMANIKANTA | psmk2006",
		description:
			"Aspiring Software Engineer with hands-on experience in full-stack development and AI/ML systems.",
	},
	verification: {
		google: "",
	},
};

export const viewport: Viewport = {
	themeColor: "#000000",
	initialScale: 1,
	minimumScale: 1,
	maximumScale: 1,
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="overscroll-y-none">
			<body
				className={`${soriaFont.variable} ${vercettiFont.variable} font-sans antialiased`}
			>
				{children}
			</body>
			<GoogleAnalytics gaId={"G-7WD4HM3XRE"} />
		</html>
	);
}
