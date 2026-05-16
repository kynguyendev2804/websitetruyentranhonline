import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import { BookMarkContextProvider } from "@/context/bookmarkContext";
import { HistoryContextProvider } from "@/context/historyConText";
import { ReactQueryProvider } from "@/context/reactQueryContext";
import { getCategories } from "./page";
import { AdminContextProvider } from "@/context/adminContext";
import { baseUrl, baseUrlNo, nameSite } from "@/constant/shareItem";
import Script from "next/script";

export const metadata: Metadata = {
  title: `${nameSite} - Read Manhwa, Manga & Manhua Online`,
  description: `✔️ Read top manga, manhwa, manhua online free, update fastest, most full, synthesized 24h free with high-quality images on ${nameSite}...read now!`,
  alternates: {
    canonical: baseUrl,
  },
  other: {
    google: 'notranslate',
  },
  openGraph: {
    locale: "en_US",
    title: `${nameSite} - Read Manhwa, Manga & Manhua Online`,
    description: `✔️ Read top manga, manhwa, manhua online free, update fastest, most full, synthesized 24h free with high-quality images on ${nameSite}...read now!`,
    images: [{ url: baseUrlNo + "/baner-shinManhwa.png" }],
    type: 'website',
    siteName: nameSite,
    url: baseUrl,
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const dataCategory = await getCategories()
  return (
    <html>
      <ReactQueryProvider>
        <BookMarkContextProvider>
          <AdminContextProvider>
            <HistoryContextProvider>
              <head>
                <link rel="icon" type="image/png" href="/favicon-64x64.png" />
                <link rel="apple-touch-icon" href="/favicon-180x180.png" />
                <Script strategy='lazyOnload' src="https://www.googletagmanager.com/gtag/js?id=G-GQMHRV9N11" />
                <Script strategy='lazyOnload' id="google-analytics">
                  {`window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-GQMHRV9N11'); `}
                </Script>
                <Script id="popupbanenr">
                  {`(function(s){s.dataset.zone='9925069',s.src='https://bvtpk.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
                </Script>
                <meta name="monetag" content="0bf71ba0b6f05c540e3261627e26f899" />
              </head>
              <body className="bg-black">
                <Header dataGenres={dataCategory} />
                <div className=" min-h-screen  ">
                  {children}
                </div>
                <Footer />
              </body>
            </HistoryContextProvider>
          </AdminContextProvider>
        </BookMarkContextProvider>
      </ReactQueryProvider>
    </html>
  );
}
