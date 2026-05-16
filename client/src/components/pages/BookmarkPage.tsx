"use client"
import CardStar from '@/components/share/CardStar';
import Title from '@/components/share/Title'
import CategoryTable from '@/components/homePage/CategoryTable';
import RankTable from '@/components/homePage/RankTable';
import { categoryInterFace, rankTypeInterFace } from '@/app/interface';
import { BookMarkContext } from '@/context/bookmarkContext';
import { useContext } from 'react';


interface props {
    dataRankTable: rankTypeInterFace,
    dataCategoryTable: categoryInterFace[],
}
const BookmarkPage = ({ dataRankTable, dataCategoryTable }: props) => {
    const { bookMark }: any = useContext(BookMarkContext)
    const data = bookMark
    return (
        <div className="lg:flex lg:container lg:pt-[50px] pb-[70px]">
            <div className='mb-[70px] lg:w-[70%] w-full '>
                <div className=' '>
                    <Title title={"Bookmark"} />
                    <div className=' bg-dark2'>
                        <div className='flex flex-wrap p-10 '>
                            {
                                bookMark.length > 0 && bookMark?.map((item: any, index: any) => {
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

export default BookmarkPage