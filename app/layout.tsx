import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ThemeProvider from "./theme-providers";
import { Footer, Navbar } from "@/components/navbar";
import { Toaster } from "@/components/ui/sonner";
import QueryProvider from "./query-provider";

const anybody = localFont({
  src: "./fonts/anybody-latin-standard-normal.woff2",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
  variable: "--font-anybody",
  display: "block",
});

export const metadata: Metadata = {
  description: "Un ejercicio educativo para generar y ordenar claves ficticias. No es un gestor de contraseñas.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={anybody.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <QueryProvider>
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
            <Toaster position="bottom-center" />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
