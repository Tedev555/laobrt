import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Geist, Geist_Mono, Noto_Sans_Lao } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import BottomNav from "@/components/bottom-nav";
import Providers from "@/components/providers";
import type { Locale } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansLao = Noto_Sans_Lao({
  variable: "--font-noto-lao",
  subsets: ["lao"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "BRT Vientiane | BRT ວຽງຈັນ",
  description: "Bus Rapid Transit information for Vientiane, Laos | ຂໍ້ມູນລົດເມ BRT ສຳລັບນະຄອຫຼວງວຽງຈັນ",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = (cookieStore.get("locale")?.value as Locale) || "lo";

  return (
    <html
      lang={locale === "lo" ? "lo" : "en"}
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansLao.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme:dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Providers locale={locale}>
          <Nav />
          <main className="flex-1 pb-16 sm:pb-0">{children}</main>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
}
