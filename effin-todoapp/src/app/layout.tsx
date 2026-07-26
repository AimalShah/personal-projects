import "~/styles/globals.css";

import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";
import { ThemeProvider } from "~/components/theme-provider";
import {ClerkProvider} from "@clerk/nextjs"

export const metadata: Metadata = {
  title: "Todo App",
  description: "An effing Todo App",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ClerkProvider>
    <html
      lang="en"
      className={`${GeistSans.variable}`}
      suppressHydrationWarning
    >
        <body className="">
      <ThemeProvider
        attribute="class"
        defaultTheme="dark"
        enableSystem
        disableTransitionOnChange
      >
          <main  className="">
          {children}
          </main>

      </ThemeProvider>
        </body>
    </html>
    </ClerkProvider>
  );
}
