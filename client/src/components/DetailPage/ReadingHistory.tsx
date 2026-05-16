"use client"
import { useContext } from 'react'
import { BookMarkContext } from '@/context/bookmarkContext'
import { comicLastestUpdateInterface } from '@/app/interface'
import { urlDetailComic } from '@/constant/url'
import Image from 'next/image'
import Title from '../share/Title'
import { HistoryContext } from '@/context/historyConText'

const ReadingHistory = () => {
    const { history }: any = useContext(HistoryContext)
    const data = history

    if (history && history.length != 0) {
        return (
            <div className='mb-30'>
                <Title title={"MY READING HISTORY"} />
                <ul className='px-5'>
                    {
                        data && data.map((item: any, index: any) => {
                            if (index < 5) {
                                return (
                                    <li key={index} className=' py-12 flex hover:scale-[1.1] duration-300 '>
                                        <a href={urlDetailComic(item.slug)} className='w-[58px] min-w-[58px] h-[72px] mr-10 rounded-3 overflow-hidden '>
                                            <Image width={58} height={72} src={item.img} alt={item.name} className=' w-full h-auto min-w-full min-h-full ' />
                                        </a>
                                        <div className='truncate flex flex-col justify-between py-5 '>
                                            <h2 className='mb-5 text-[15px] font-[600] truncate '>
                                                <a href={urlDetailComic(item.slug)} className='hover:text-purple duration-200 ' >{item.name}</a>
                                            </h2>
                                            <div className='pb-5'>
                                                <a href="" className='text-12 px-10 py-5 rounded-5 bg-bg_linear font-[600]  '  >
                                                    Chapter {item.chapters[0].name}
                                                </a>
                                            </div>
                                        </div>
                                    </li>
                                )
                            }

                        })
                    }

                </ul>
            </div>
        )
    }

}

export default ReadingHistory