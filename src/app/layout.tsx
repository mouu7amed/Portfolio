import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohammed Azzab | Senior Software Engineer",
  description:
    "Senior Software Engineer with 4+ years designing and shipping production systems across AI, SaaS, and B2B. Expertise in React, Next.js, TypeScript, and Node.js across the full stack.",
  openGraph: {
    title: "Mohammed Azzab | Senior Software Engineer",
    description:
      "Senior Software Engineer with 4+ years designing and shipping production systems across AI, SaaS, and B2B.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammed Azzab | Senior Software Engineer",
    description:
      "Senior Software Engineer with 4+ years designing and shipping production systems across AI, SaaS, and B2B.",
  },
};

const themeScript = `(function(){var t=localStorage.getItem('theme');if(!t)t='dark';document.documentElement.classList.add(t)})()`;

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
