
import { chapterInterFace } from '@/app/interface';
import ChapterPage from '@/components/pages/ChapterPage';
import { baseUrl, baseUrlNo, nameSite } from '@/constant/shareItem';
import { urlChapter, urlDetailComic } from '@/constant/url';
import type { Metadata, ResolvingMetadata } from 'next'
import Script from 'next/script';

export async function generateMetadata(
    { params }: { params: Promise<{ chapter: string, manga: string }> },
    parent: ResolvingMetadata
): Promise<Metadata> {
    const IdChapter = (await params).chapter.split("-")[1]
    const IdComic = (await params).manga
    const data: chapterInterFace = await getChapterDetail(IdComic, IdChapter)
    return {
        title: `${data.story.name} - Chapter ${data.name} - ${nameSite}`,
        description: `✔️Read ${data.story.name} - Chapter ${data.name} online in high quality, full color free English version at ${nameSite}...read now!`,
        alternates: {
            canonical: baseUrlNo + urlChapter(data.story.slug, data.name),
        },
        openGraph: {
            locale: "en_US",
            title: `${data.story.name} - Chapter ${data.name} - ${nameSite}`,
            description: `✔️Read ${data.story.name} - Chapter ${data.name} online in high quality, full color free English version at ${nameSite}...read now!`,
            type: 'article',
            images: [{ url: data.story.img },],
            siteName: nameSite, ///
            url: baseUrlNo + urlChapter(data.story.slug, data.name),
        },
    }
}

const page = async ({ params }: { params: Promise<{ chapter: string, manga: string }> }) => {
    const IdChapter = (await params).chapter.split("-")[1]
    const IdComic = (await params).manga

    const [dataChapter, dataAllchapterName] = await Promise.all([
        getChapterDetail(IdComic, IdChapter),
        GetAllChapterName(IdComic)
    ])
    const data: chapterInterFace = dataChapter
    const jsonJD = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebPage",
                "@id": baseUrlNo + urlDetailComic(data.story.slug),
                "url": baseUrlNo + urlDetailComic(data.story.slug),
                "name": `${data.story.name} - ${nameSite}`,
                "isPartOf": {
                    "@id": baseUrlNo + "/#website"
                },
                "primaryImageOfPage": {
                    "@id": baseUrlNo + urlDetailComic(data.story.slug) + "/#primaryimage"
                },
                "image": {
                    "@id": baseUrlNo + urlDetailComic(data.story.slug) + "/#primaryimage"
                },
                "thumbnailUrl": data.story.img,
                "datePublished": new Date(),
                "dateModified": new Date(),
                "breadcrumb": {
                    "@id": baseUrlNo + urlDetailComic(data.story.slug) + "/#breadcrumb"
                },
                "inLanguage": "en-US",
                "potentialAction": [
                    {
                        "@type": "ReadAction",
                        "target": [
                            baseUrlNo + urlDetailComic(data.story.slug)
                        ]
                    }
                ]
            },
            {
                "@type": "ImageObject",
                "inLanguage": "en-US",
                "@id": baseUrlNo + urlDetailComic(data.story.slug) + "/#primaryimage",
                "url": data.story.img,
                "contentUrl": data.story.img,
                "width": 640,
                "height": 916
            },
            {
                "@type": "BreadcrumbList",
                "@id": baseUrlNo + urlDetailComic(data.story.slug) + "/#breadcrumb",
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
                        "name": data.story.name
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
            <ChapterPage data={dataChapter} dataChapterName={dataAllchapterName} />
            <Script
                id="chapterJson"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonJD) }}
            />
        </>

    )
}
export default page

const getChapterDetail = async (id: string, chapter: string) => {
    try {
        const res = await fetch(`${process.env.url_backend}/chapter/detail/${id}/${chapter}`, { cache: "no-store" })
        const data = await res.json()
        return data.data
    } catch (error) {
        console.log(error);
    }
}

const GetAllChapterName = async (storyId: any) => {
    try {
        const res = await fetch(`${process.env.url_backend}/chapter/allChapter/${storyId}`, { cache: "no-store" })
        const data = await res.json()
        return data.data
    } catch (error) {
        console.log(error);
    }
}