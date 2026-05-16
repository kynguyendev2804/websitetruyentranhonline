
import { baseUrlNo } from '@/constant/shareItem'
import { urlCategory, urlDetailComic } from '@/constant/url'
import type { MetadataRoute } from 'next'
import { getCategories } from './page'
import { categoryInterFace } from './interface'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const comic = await getSiteMapComic({ limit: 10000, offset: 0 })
    const dataComic = comic.data.map((item: { slug: string }) => {
        return ({
            url: baseUrlNo + urlDetailComic(item.slug),
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 0.8,
        })
    })

    // const cate = await getCategories()
    // const dataCate = cate.map((item: categoryInterFace) => {
    //     return ({
    //         url: baseUrlNo + urlCategory(item.slug),
    //         lastModified: new Date(),
    //         changeFrequency: "daily",
    //         priority: 0.7,
    //     })
    // })
    return [
        {
            url: baseUrlNo,
            lastModified: new Date(),
            changeFrequency: "daily",
            priority: 1,
        },
        ...dataComic,
    ]
}
export const getSiteMapComic = async ({ limit, offset }: { limit: number, offset: number }) => {
    const res = await fetch(`${process.env.url_backend}/comic/sitemap/${limit}/${offset}`, {
        cache: "no-store"
    })
    const data = await res.json()
    return data
}