import "./globals.css";
import QueryProvider from "@/providers/query-provider";
import { AuthProvider } from "@/components/auth/auth-provider";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "Store Management System - Manage Your Store Efficiently",
  description: "Complete store management solution with inventory tracking, order processing, and analytics",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <QueryProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
