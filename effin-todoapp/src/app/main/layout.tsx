import { GeistSans } from "geist/font/sans";
import { type Metadata } from "next";
import Sidebar from "~/components/sidebar";

export const metadata: Metadata = {
    title: "Todo App - Main",
    description: "An effing Todo App",
    icons: [{ rel: "icon", url: "/favicon.ico" }],
  };

  export default function RootLayout({
    children,
  }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html 
        lang="en"
      className={`${GeistSans.variable}`}
      suppressHydrationWarning>
            <body className="grid grid-cols-6">
                <Sidebar/>
                <div className="col-span-5">
                {children}
                </div>
            </body>
        </html>
    )
  }  