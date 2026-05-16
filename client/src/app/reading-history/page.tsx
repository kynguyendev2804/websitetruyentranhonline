import { getCategories, getTopViewTable } from "../page"
import HistoryPage from "@/components/pages/HistoryPage"
import { nameSite } from "@/constant/shareItem"
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Reading History - ${nameSite}`,
        description: `welcome to ${nameSite}`,
    }
}

const page = async () => {

    const [dataRankTable, dataCategoryTable] = await Promise.all([getTopViewTable(), getCategories()])
    return (
        <HistoryPage dataCategoryTable={dataCategoryTable} dataRankTable={dataRankTable} />
    )
}

export default page