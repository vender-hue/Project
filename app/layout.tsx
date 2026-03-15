import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InfiniteMarquee from "@/components/InfiniteMarquee";

export const metadata: Metadata = {
    title: "VELURA — แฟชั่นร่วมสมัย",
    description:
        "ค้นพบแฟชั่นร่วมสมัยที่ VELURA เสื้อผ้าคุณภาพพรีเมียม ดีไซน์มินิมอลทันสมัย",
    keywords: ["แฟชั่น", "เสื้อผ้า", "ร่วมสมัย", "มินิมอล", "พรีเมียม"],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="th">
            <body className="flex min-h-screen flex-col">
                <Providers>
                    <InfiniteMarquee />
                    <Header />
                    <main className="flex-1">{children}</main>
                    <Footer />
                </Providers>
            </body>
        </html>
    );
}
