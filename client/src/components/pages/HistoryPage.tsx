"use client"
import CardStar from '@/components/share/CardStar';
import Title from '@/components/share/Title'
import CategoryTable from '@/components/homePage/CategoryTable';
import RankTable from '@/components/homePage/RankTable';
import { categoryInterFace, rankTypeInterFace } from '@/app/interface';
import { useContext } from 'react';
import { HistoryContext } from '@/context/historyConText';


interface props {
    dataRankTable: rankTypeInterFace,
    dataCategoryTable: categoryInterFace[],
}
const HistoryPage = ({ dataRankTable, dataCategoryTable }: props) => {
    const { history }: any = useContext(HistoryContext)
    const data = history
    return (
        <div className="lg:flex lg:container lg:pt-[50px] pb-[70px]">
            <div className='mb-[70px] lg:w-[70%] w-full '>
                <div className=' '>
                    <Title title={"Reading History"} />
                    <div className=' bg-dark2'>
                        <div className='flex flex-wrap p-10 '>
                            {
                                data.length > 0 && data?.map((item: any, index: any) => {
                                    return (
                                        <div key={index} className='lg:w-1/5 md:w-1/4 w-1/3  '>
                                            <CardStar data={item} />
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </div>
            <div className="lg:ml-15 lg:w-[30%] w-full ">
                <RankTable data={dataRankTable} />
                <CategoryTable data={dataCategoryTable} />
            </div>

        </div>
    )
}

export default HistoryPage