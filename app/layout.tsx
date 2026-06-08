import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import "./style.css";
import { RecipesProvider } from "./context/RecipesContext";
import Navbar from "./components/Navbar";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Recetario Digital | Bebidas y Preparados",
  description: "Recetario Digital - Tu colección personal de bebidas y preparados. Crea, guarda y descubre recetas de cócteles.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${poppins.variable} h-full antialiased`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta name="theme-color" content="#a975b5" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </head>
      <body>
        <RecipesProvider>
          <div id="app">
            <div className="app-container" id="app-container">
              {children}
            </div>
            <Navbar />
          </div>
        </RecipesProvider>
      </body>
    </html>
  );
}
