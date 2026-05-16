import BookmarkPage from "@/components/pages/BookmarkPage"
import { getCategories, getTopViewTable } from "../page"
import type { Metadata } from 'next'
import { nameSite } from "@/constant/shareItem"

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `BookMark - ${nameSite}`,
        description: `welcome to ${nameSite}`,
    }
}
const page = async () => {
    const [dataRankTable, dataCategoryTable] = await Promise.all([
        getTopViewTable(),
        getCategories()
    ]);
    return (
        <BookmarkPage dataCategoryTable={dataCategoryTable} dataRankTable={dataRankTable} />
    )
}

export default page