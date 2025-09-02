import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Alishbah Wazir Bhatti - Portfolio",
  description: "Portfolio of Alishbah Wazir Bhatti – BS Artificial Intelligence student at Bahria University E-9 Islamabad. Passionate about AI, Blender 3D, and football, with strong leadership and teamwork skills. Explore my projects, skills, and journey.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
           <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <Toaster/>
            {children}
           </ThemeProvider>
      </body>
    </html>
  );
}
