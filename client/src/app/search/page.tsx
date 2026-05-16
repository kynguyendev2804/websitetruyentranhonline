import SearchPage from "@/components/pages/SearchPage"
import { getCategories, getTopViewTable } from "../page"
import type { Metadata } from 'next'
import { nameSite } from "@/constant/shareItem"

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ s: string }> }): Promise<Metadata> {
    const search = (await searchParams).s
    return {
        title: `${search} - ${nameSite}`,
        description: `welcome to ${nameSite}!`
    }
}

const page = async ({ searchParams }: { searchParams: Promise<{ s: string }> }) => {
    const stringQuery = (await searchParams).s
    const [dataRankTable, dataCategoryTable, dataQueryComic] = await Promise.all([getTopViewTable(), getCategories(), getQueryComic(stringQuery)])
    return (
        <SearchPage dataCategoryTable={dataCategoryTable} dataRankTable={dataRankTable} data={dataQueryComic} keyQuery={stringQuery} />
    )
}
const getQueryComic = async (query: string) => {
    const res = await fetch(`${process.env.url_backend}/comic/fillterAll?q=${query}`, {
        next: { revalidate: 60 }
    })
    const data = await res.json()
    return data.data
}

export default page