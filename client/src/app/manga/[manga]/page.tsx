import { detailComicInterFace } from "@/app/interface"
import DetailPage from "@/components/pages/DetailPage"
import { baseUrl, baseUrlNo, nameSite } from "@/constant/shareItem"
import { urlDetailComic } from "@/constant/url"
import Script from "next/script"
import type { Metadata, ResolvingMetadata } from 'next'

export async function generateMetadata(
    { params, }: { params: Promise<{ manga: string }> },
    parent: ResolvingMetadata
): Promise<Metadata> {
    const slug = (await params).manga
    const data: detailComicInterFace = await getDataDetailComic({ slug: slug })
    return {
        title: `${data.name} - ${nameSite}`,
        description: `✔️Read ${data.name} lastest chapter online in high quality, full color free English version at ${nameSite}...read now!`,
        alternates: {
            canonical: baseUrlNo + urlDetailComic(data.slug),
        },
        openGraph: {
            locale: "en_US",
            title: `${data.name} - ${nameSite}`,
            description: `✔️Read ${data.name} lastest chapter online in high quality, full color free English version at ${nameSite}...read now!`,
            type: 'article',
            images: [{ url: data.img },],
            siteName: nameSite,
            url: baseUrlNo + urlDetailComic(data.slug),
        },
    }
}
const page = async ({
    params,
}: { params: Promise<{ manga: string }> }) => {
    const slug = (await params).manga
    const [dataDetailComic] = await Promise.all([getDataDetailComic({ slug: slug })])
    const data: detailComicInterFace = dataDetailComic
    const jsonJD = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": baseUrlNo + urlDetailComic(data.slug),
                "url": baseUrlNo + urlDetailComic(data.slug),
                "name": `${data.name} - ${nameSite}`,
                "isPartOf": {
                    "@id": baseUrlNo + "/#website"
                },
                "primaryImageOfPage": {
                    "@id": baseUrlNo + urlDetailComic(data.slug) + "/#primaryimage"
                },
                "image": {
                    "@id": baseUrlNo + urlDetailComic(data.slug) + "/#primaryimage"
                },
                "thumbnailUrl": data.img,
                "datePublished": new Date(),
                "dateModified": new Date(),
                "breadcrumb": {
                    "@id": baseUrlNo + urlDetailComic(data.slug) + "/#breadcrumb"
                },
                "inLanguage": "en-US",
                "potentialAction": [
                    {
                        "@type": "ReadAction",
                        "target": [
                            baseUrlNo + urlDetailComic(data.slug)
                        ]
                    }
                ]
            },
            {
                "@type": "ImageObject",
                "inLanguage": "en-US",
                "@id": baseUrlNo + urlDetailComic(data.slug) + "/#primaryimage",
                "url": data.img,
                "contentUrl": data.img,
                "width": 640,
                "height": 916
            },
            {
                "@type": "BreadcrumbList",
                "@id": baseUrlNo + urlDetailComic(data.slug) + "/#breadcrumb",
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
                        "name": "Manga",
                        "item": baseUrlNo + urlDetailComic("")
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": data.name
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
            <DetailPage data={dataDetailComic} />
            <Script
                id="ComicDetail"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonJD) }}
            />
        </>

    )
}

export default page
const getDataDetailComic = async ({ slug }: { slug: string }) => {
    const res = await fetch(`${process.env.url_backend}/comic/getDetailComic/${slug}`, {
        cache: "no-store"
    })
    const data = await res.json()
    return data.data
}