import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import React from "react";
import Header from "@/app/components/specific/Header";
import Providers from "./providers";

export const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"]
});


export const metadata: Metadata = {
  title: "Imperial Library",
  description: "A Library of old collections",
  
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode,
  home: React.ReactNode
}>) {
  return (
    
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased`}
      >
        <Providers>
        <div className="flex flex-col">
          <Header />
          <div className="w-full h-[calc(100vh-76px)] overflow-y-auto bg-amber-100">
          {children}
          </div>
        </div>
        </Providers>
      </body>
    </html>
  );
}
