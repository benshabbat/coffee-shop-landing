import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "קפה בית - חנות קפה בלב העיר",
  description: "חווית קפה אותנטית בלב העיר. קפה טרי שנקלה במקום וקינוחים ביתיים מפתים",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
          <div className="container mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <div 
                className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent"
              >
                קפה בית ☕
              </div>
              <nav className="hidden md:flex space-x-8 space-x-reverse">
                {['בית', 'תפריט', 'גלריה', 'אודות', 'צור קשר'].map((item) => (
                  <a
                    key={item}
                    href={`#${item === 'בית' ? 'home' : item}`}
                    className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
