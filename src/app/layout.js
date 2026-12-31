import { DM_Sans, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StoreProvider from "@/store/StoreProvider";

const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    variable: "--font-dm-sans",
});

const lora = Lora({
    subsets: ["latin"],
    weight: ["500", "600", "700"],
    variable: "--font-lora",
});

export const metadata = {
    title: {
        default: "Nuvora — Online Course Platform",
        template: "%s | Nuvora",
    },
    description: "Browse, enroll in, and manage online courses.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${dmSans.variable} ${lora.variable}`}>
            <body className="min-h-screen flex flex-col">
                <StoreProvider>
                    <Navbar />
                    <main className="flex-1">{children}</main>
                    <Footer />
                </StoreProvider>
            </body>
        </html>
    );
}