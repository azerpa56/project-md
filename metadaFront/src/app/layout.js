import { Inter } from "next/font/google";
import "./globals.css";
import "./flow.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Metadata Project",
  description: "Páginas construidas desde un modelo de base de datos EAV",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
