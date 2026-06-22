import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashlin | Healthcare Innovation & AI Research Portfolio",
  description: "Professional biomedical engineering and healthcare AI portfolio showcasing medical device designs, neurotechnology research, and clinical diagnostics applications.",
  keywords: [
    "Biomedical Engineering",
    "Healthcare AI",
    "Neurotechnology",
    "Medical Devices",
    "U-Net CT Scan Segmentation",
    "Stroke Rehabilitation Glove",
    "Diffusion Models Cells",
    "EEG Signal Processing"
  ],
  authors: [{ name: "Ashlin" }]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen relative flex flex-col font-sans transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
