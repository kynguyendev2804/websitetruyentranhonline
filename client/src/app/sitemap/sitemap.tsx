import { baseUrlNo } from '@/constant/shareItem'
import { urlChapter } from '@/constant/url';
import type { MetadataRoute } from 'next'
import { chapterInterFace } from '../interface';


export async function generateSitemaps() {
    const data = await countSiteMapChapter({ limit: 5000 })
    const sitemaps = Array.from({ length: data.totalPage }, (_, index) => ({ id: index }));
    return sitemaps;
}
export default async function sitemap({ id }: { id: number }): Promise<MetadataRoute.Sitemap> {
    const offset = id * 5000
    const limit = 5000
    const chapter = await getSiteMapChapter({ limit: limit, offset: offset })
    return chapter.data.map((item: chapterInterFace) => ({
        url: baseUrlNo + urlChapter(item.story.slug, item.name),
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.7,
    }))
}
const countSiteMapChapter = async ({ limit }: { limit: number }) => {
    const res = await fetch(`${process.env.url_backend}/chapter/countAllChapterSiteMap/${limit}`, {
        cache: "no-store"
    })
    const data = await res.json()
    return data
}
const getSiteMapChapter = async ({ limit, offset }: { limit: number, offset: number }) => {
    const res = await fetch(`${process.env.url_backend}/chapter/sitemap/${limit}/${offset}`, {
        cache: "no-store"
    })
    const data = await res.json()
    return data
}