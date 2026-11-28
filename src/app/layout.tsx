import type { Metadata } from "next";
import { Exo, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { Toaster } from "sileo";
import AuthSessionProvider from "@/context/auth.session.provider";
import CartItemsContext from "@/context/cartItemsContext";
import WishlistItemsContext from "@/context/wishList";
import { OfflineBanner } from "@/components/utils/offline-banner";

const exo = Exo({
  subsets: ["latin"],
  variable: "--font-sans",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "FreshCart | Fresh Groceries & Online Shopping",
    template: "%s | FreshCart",
  },
  description:
    "Shop fresh groceries, electronics, fashion, and everyday essentials online at FreshCart with fast delivery and great deals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistMono.variable,
        "font-sans",
        exo.variable,
      )}
    >
      <body className="min-h-full flex flex-col relative ">
        <AuthSessionProvider>
          <WishlistItemsContext>
            <CartItemsContext>
              <Navbar />
              <Toaster
                position="top-center"
                theme="light"
                options={{
                  fill: "white",
                  roundness: 12,
                  styles: {
                    description: "text-slate-700!",
                  },
                }}
              />

              <main className="flex-1">{children}</main>
              <Footer />
              <OfflineBanner />
            </CartItemsContext>
          </WishlistItemsContext>


        </AuthSessionProvider>
      </body>
    </html>
  );
}
