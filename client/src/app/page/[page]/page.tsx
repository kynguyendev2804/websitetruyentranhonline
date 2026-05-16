import { getCategories, getNewSeries, getPopularToDay, getSlider, getTopViewTable } from "@/app/page"
import HomePage from "@/components/pages/HomePage"
import type { Metadata } from 'next'
import { baseUrl, nameSite } from "@/constant/shareItem"
import { notFound } from 'next/navigation'

export async function generateMetadata({ params }: { params: Promise<{ page: string }> },): Promise<Metadata> {
    const page = (await params).page
    return {
        title: `${nameSite} - Read Manga - page ${page}`,
        description: `welcome to ${nameSite}!`,
    }
}


const page = async ({ params }: { params: Promise<{ page: number }> }) => {
    const numberPage = (await params).page

    const [dataTopViewTable, dataComicUpdate, dataCategories, dataNewSeries, dataPopularDay, dataSlider] = await Promise.all([
        getTopViewTable(),
        getNewUpdatePage(numberPage),
        getCategories(),
        getNewSeries(),
        getPopularToDay(),
        getSlider()
    ])

    const dataPage = {
        totalPage: dataComicUpdate.totalPage,
        numberPage: numberPage
    }
    return (
        <HomePage slider={dataSlider} rankTable={dataTopViewTable} comicUpdate={dataComicUpdate.data} page={dataPage} category={dataCategories} newSeries={dataNewSeries} popularDay={dataPopularDay} />
    )
}
const getNewUpdatePage = async (page?: number) => {
    const res = await fetch(`${process.env.url_backend}/comic/getLastestUpdate?page=${page || 1}`, {
        cache: "no-store"
    })
    const data = await res.json()
    if (!data || data.data.length == 0) {
        notFound()
    }
    return data
}

export default page