"use client"
import { rankTableInterface, rankTypeInterFace } from '@/app/interface';
import Title from '@/components/share/Title'
import Image from 'next/image';
import React, { useState } from 'react'
import { FaStar } from "react-icons/fa";
import { urlCategory, urlDetailComic } from "@/constant/url"
import { FaStarHalfAlt } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";


interface props {
    data: rankTypeInterFace
}
const RankTable = ({ data }: props) => {
    const [dataTable, setDataTable] = useState<rankTableInterface[]>(data.dataWeek)
    const [active, setActive] = useState<string>("Weekly")
    const menu = [,
        {
            name: 'Weekly',
            data: data.dataWeek
        },
        {
            name: 'Monthly',
            data: data.dataMonth
        },
        {
            name: 'All',
            data: data.dataAll
        },
    ]
    return (
        <div className='lg:min-w-[30%] mb-25 '>
            <Title title={"Popular Series"} />
            <div className='bg-dark2 p-10 '>
                <ul className='p-6 flex bg-dark3 rounded-3 mb-10 '>
                    {
                        menu.map((item, index) => {
                            return (
                                <li key={index} onClick={() => { setDataTable(item.data); setActive(item.name) }} className={`${item.name == active && "bg-purple"} text-12 cursor-pointer w-1/3 p-2 text-center rounded-3 font-medium`}>
                                    {item.name}
                                </li>
                            )
                        })
                    }
                </ul>
                <ul>
                    {
                        dataTable.map((item, index) => {
                            const length = item.story.categories.length
                            return (
                                <li key={index} className='px-15 py-12 flex hover:scale-[1.1] duration-300 '>
                                    <div className='w-[25px] min-w-[25px] h-[25px] flex items-center justify-center border-[0.5px] border-[#888] text-center mt-15 mr-5' >
                                        {index + 1}
                                    </div>
                                    <a href={urlDetailComic(item.story.slug)} className='w-[58px] min-w-[58px] h-[72px] mx-10 rounded-3 overflow-hidden '>
                                        <Image width={58} height={72} src={item.story.img} alt={item.story.name} className=' w-full h-auto min-w-full min-h-full ' />
                                    </a>
                                    <div>
                                        <h3 className='mb-5 text-[13.3px] '>
                                            <a href={urlDetailComic(item.story.slug)} className='hover:text-purple duration-200 ' >{item.story.name}</a>
                                        </h3>
                                        <span className='text-[0.9em] text-[#999] truncate-multiline' >
                                            <b>Genres: </b>
                                            {
                                                item.story.categories.map((item, index) => {
                                                    return (
                                                        <a key={index} href={urlCategory(item.slug)} className='text-[#ddd] hover:text-purple duration-200 '>{item.name}{index + 1 != length && ","} </a>
                                                    )
                                                })
                                            }
                                        </span>
                                        <div className='flex items-center mt-8 '>
                                            <div className='flex'>
                                                {
                                                    Array.from({ length: 5 }, (_, index) => {
                                                        const avg = Number(item.story.avgLike) / 2;
                                                        return (
                                                            <div key={index}>
                                                                {
                                                                    index < Math.floor(avg) ? (
                                                                        <FaStar className='text-[#ffc700]' />
                                                                    ) : avg % 1 >= 0.5 && index === Math.floor(avg) ? (
                                                                        <FaStarHalfAlt className='text-[#ffc700]' />
                                                                    ) : <FaRegStar className='text-[#ffc700]' />
                                                                }
                                                            </div>
                                                        );
                                                    })
                                                }
                                            </div>
                                            <div className='text-13 text-[#999] pt-3 ml-5 italic ' >
                                                {item.story.avgLike}
                                            </div>
                                        </div>

                                    </div>
                                </li>

                            )
                        })

                    }

                </ul>
            </div>
        </div>
    )
}

export default RankTable