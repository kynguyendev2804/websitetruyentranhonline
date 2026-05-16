import { genresInterFace } from "@/app/interface"
import GenresPage from "@/components/pages/GenresPage"
import { baseUrl, baseUrlNo, nameSite } from "@/constant/shareItem"
import { urlCategory } from "@/constant/url"
import type { Metadata } from 'next'
import Script from "next/script"
import { notFound } from 'next/navigation'


export async function generateMetadata(
    { params, }: { params: Promise<{ genres: string }> }): Promise<Metadata> {
    const slugGenres = (await params).genres
    const data: genresInterFace = await getCategoryDetail(slugGenres, "1")
    return {
        title: `${data.data.name} - ${nameSite}`,
        alternates: {
            canonical: baseUrlNo + urlCategory(data.data.slug),
        },
        openGraph: {
            locale: "en_US",
            title: `${data.data.name} - ${nameSite}`,
            type: 'website',
            siteName: nameSite,
            url: baseUrl + urlCategory(data.data.slug),
        },
    }
}
const page = async ({ params, searchParams }: { params: Promise<{ genres: string }>, searchParams: Promise<{ page: string }> }) => {
    const slugGenres = (await params).genres
    const numberPage = (await searchParams)?.page

    const [dataDetailGenres] = await Promise.all([getCategoryDetail(slugGenres, numberPage ?? "1")])
    const dataPage = {
        totalPage: Number(dataDetailGenres.totalPage),
        numberPage: Number(numberPage ?? 1)
    }
    const data: genresInterFace = dataDetailGenres
    const jsonJD = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "CollectionPage",
                "@id": baseUrlNo + urlCategory(data.data.slug),
                "url": baseUrlNo + urlCategory(data.data.slug),
                "name": `${data.data.name} - ${nameSite}`,
                "isPartOf": {
                    "@id": baseUrlNo + "/#website"
                },
                "primaryImageOfPage": {
                    "@id": baseUrlNo + urlCategory(data.data.slug) + "/#primaryimage"
                },
                "image": {
                    "@id": baseUrlNo + urlCategory(data.data.slug) + "/#primaryimage"
                },
                "thumbnailUrl": baseUrlNo + "/baner-shinManhwa.png",
                "description": `Read top manga, manhwa, manhua online free, update fastest, most full, synthesized 24h free with high-quality images on ${nameSite}!`,
                "breadcrumb": {
                    "@id": baseUrlNo + urlCategory(data.data.slug) + "/#breadcrumb"
                },
                "inLanguage": "en-US"
            },
            {
                "@type": "ImageObject",
                "inLanguage": "en-US",
                "@id": baseUrl + urlCategory(data.data.slug) + "/#primaryimage",
                "url": baseUrlNo + "/baner-shinManhwa.png",
                "contentUrl": baseUrlNo + "/baner-shinManhwa.png",
                "width": 600,
                "height": 858
            },
            {
                "@type": "BreadcrumbList",
                "@id": baseUrlNo + urlCategory(data.data.slug) + "/#breadcrumb",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": baseUrl
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": data.data.name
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
            <GenresPage data={dataDetailGenres} page={dataPage} />
            <Script
                id="genresJson"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonJD) }}
            />
        </>
    )
}
export default page

const getCategoryDetail = async (slugCategory: string, query: string) => {
    const res = await fetch(`${process.env.url_backend}/category/getDetailCategory/${slugCategory}?page=${query || 1}`,
        {
            cache: "no-store"
        })
    const data = await res.json()
    if (!data || data.data.StoryCategories.length == 0) {
        notFound()
    }
    return data
}