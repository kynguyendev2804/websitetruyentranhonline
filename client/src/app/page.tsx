import HomePage from "@/components/pages/HomePage";
import { baseUrl, baseUrlNo, nameSite } from "@/constant/shareItem";
import Script from "next/script";
export const dynamic = "force-dynamic";

export default async function Home() {
  const [dataTopViewTable, dataComicUpdate, dataCategories, dataNewSeries, dataPopularDay, dataSlider] = await Promise.all([
    getTopViewTable(),
    getNewUpdateComic(),
    getCategories(),
    getNewSeries(),
    getPopularToDay(),
    getSlider()
  ])
  const jsonJD = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": baseUrl,
        "url": baseUrl,
        "name": `${nameSite} - Read Manhwa, Manga & Manhua Online`,
        "isPartOf": {
          "@id": baseUrlNo + "/#website"
        },
        "datePublished": new Date(),
        "dateModified": new Date(),
        "description": `✔️ Read top manga, manhwa, manhua online free, update fastest, most full, synthesized 24h free with high-quality images on ${nameSite}!`,
        "breadcrumb": {
          "@id": baseUrlNo + "/#breadcrumb"
        },
        "inLanguage": "en-US",
        "potentialAction": [
          {
            "@type": "ReadAction",
            "target": [
              baseUrl
            ]
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": baseUrlNo + "/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home"
          }
        ]
      },
      {
        "@type": "WebSite",
        "@id": baseUrlNo + "/#website",
        "url": baseUrl,
        "name": nameSite,
        "description": "Read Manhwa, Manga & Manhua Online",
        "potentialAction": [
          {
            "@type": "SearchAction",
            "target": {
              "@type": "EntryPoint",
              "urlTemplate": baseUrlNo + "/search?s={search_term_string}"
            },
            "query-input": "required name=search_term_string"
          }
        ],
        "inLanguage": "en-US"
      }
    ]
  }

  return (
    <>
      <HomePage slider={dataSlider} rankTable={dataTopViewTable} comicUpdate={dataComicUpdate} category={dataCategories} newSeries={dataNewSeries} popularDay={dataPopularDay} />
      <Script
        id="homeJson"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonJD) }}
      />
    </>

  );
}
export const getTopViewTable = async () => {
  const res = await fetch(`${process.env.url_backend}/rankView/get10TopView`, {
    cache: "no-store"
  })
  const data = await res.json()
  return data
}
export const getNewUpdateComic = async (page?: string) => {
  const res = await fetch(`${process.env.url_backend}/comic/getLastestUpdate?page=${page || 1}`, {
    cache: "no-store"
  })
  const data = await res.json()
  return data.data
}
export const getCategories = async () => {
  const res = await fetch(`${process.env.url_backend}/category`, {
   cache: "no-store"
  })
  const data = await res.json()
  return data.data
}
export const getNewSeries = async () => {
  const res = await fetch(`${process.env.url_backend}/comic/newSeries`, {
   cache: "no-store"
  })
  const data = await res.json()
  return data.data
}
export const getPopularToDay = async () => {
  const res = await fetch(`${process.env.url_backend}/rankView/get14TopView`, {
   cache: "no-store"
  })
  const data = await res.json()
  return data.data
}
export const getSlider = async () => {
  const res = await fetch(`${process.env.url_backend}/slider`, {
   cache: "no-store"
  })
  const data = await res.json()
  return data.data
}

// export const getTopViewTable = async () => {
//   const res = await fetch(`${process.env.url_backend}/rankView/get10TopView`, {
//     next: { revalidate: 60 * 60 }
//   })
//   const data = await res.json()
//   return data
// }
// export const getNewUpdateComic = async (page?: string) => {
//   const res = await fetch(`${process.env.url_backend}/comic/getLastestUpdate?page=${page || 1}`, {
//     cache: "no-store"
//   })
//   const data = await res.json()
//   return data.data
// }
// export const getCategories = async () => {
//   const res = await fetch(`${process.env.url_backend}/category`, {
//     next: { revalidate: 60 * 60 }
//   })
//   const data = await res.json()
//   return data.data
// }
// export const getNewSeries = async () => {
//   const res = await fetch(`${process.env.url_backend}/comic/newSeries`, {
//     next: { revalidate: 60 * 60 }
//   })
//   const data = await res.json()
//   return data.data
// }
// export const getPopularToDay = async () => {
//   const res = await fetch(`${process.env.url_backend}/rankView/get14TopView`, {
//     next: { revalidate: 60 * 10 }
//   })
//   const data = await res.json()
//   return data.data
// }
// export const getSlider = async () => {
//   const res = await fetch(`${process.env.url_backend}/slider`, {
//     next: { revalidate: 60 * 60 }
//   })
//   const data = await res.json()
//   return data.data
// }

