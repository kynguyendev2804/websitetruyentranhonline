import { comicLastestUpdateInterface } from '@/app/interface';
import { urlChapter, urlDetailComic } from '@/constant/url';
import Image from 'next/image';
import React from 'react'
import { handleDate } from "@/helper/dateHandle"
import { FaAngleRight } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";
import Title from '../share/Title';
interface props {
    data: comicLastestUpdateInterface[],
    page?: {
        totalPage: number,
        numberPage: number
    }
}
const NewComic = ({ data, page }: props) => {
    return (
        <div className='mb-25'>
            <Title title={"Latest Update"} homePage={true} />
            <div className='p-10 bg-dark2'>
                <div className=' flex flex-wrap '>
                    {
                        data && data.map((item, index) => {
                            if (item.chapters[0]) {
                                return (
                                    <div key={index} className='w-1/2 md:w-1/4 hover:scale-[1.1] duration-300 '>
                                        <div className='m-10 '>
                                            <div>
                                                <div className='rounded-5 overflow-hidden'>
                                                    <a href={urlDetailComic(item.slug)} className='pt-[137%] relative overflow-hidden block ' >
                                                        <Image width={200} height={200} src={item.img} alt={item.name} className='absolute top-0 w-full h-auto min-h-full hover:scale-[1.1] duration-300  ' />
                                                    </a>
                                                </div>
                                                <div className='text-text h-[125px]   '>
                                                    <h4 className='h-[42px] text-center font-[600] my-8 mb-3 leading-[20px] overflow-hidden '>
                                                        <a className=' hover:text-purple duration-200 truncate-multiline' href={urlDetailComic(item.slug)}>{item.name}</a>
                                                    </h4>
                                                    <ul>
                                                        <li className='mb-5 rounded-5 bg-dark3 text-12 py-6 px-10 hover:bg-purple hover:text-white   '>
                                                            <a href={urlChapter(item.slug, item.chapters[0].name)} className='flex justify-between' >
                                                                <span className='text-12 font-[500] '>Ch.{item.chapters[0].name}</span>
                                                                <span className='text-11 '>{handleDate(item.chapters[0].createdAt)}</span>
                                                            </a>
                                                        </li>
                                                        {
                                                            item.chapters[1] &&
                                                            <li className='mb-5 rounded-5 bg-dark3 text-12 py-6 px-10 hover:bg-purple hover:text-white   '>
                                                                <a href={urlChapter(item.slug, item.chapters[1].name)} className='flex justify-between' >
                                                                    <span className='text-12 font-[500] '>Ch.{item.chapters[1].name}</span>
                                                                    <span className='text-11 '>{handleDate(item.chapters[1].createdAt)}</span>
                                                                </a>
                                                            </li>
                                                        }
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            }

                        })
                    }
                </div>
                <div className='py-15 text-center flex items-center justify-center  '>
                    <a href={Number(page?.numberPage) - 1 == 1 ? "/" : `/page/${Number(page?.numberPage) - 1}`} className={`${!page && "hidden" || page?.numberPage == 1 && "hidden"} bg-purple text-[16px] font-[600] py-5 px-10 rounded-2 w-[110px] flex items-center mx-5 justify-center`} >
                        <FaAngleLeft size={17} className=' pt-2' />
                        Previous
                    </a>
                    <a href={`/page/${Number(page?.numberPage || 1) + 1}`} className={`${page?.numberPage == page?.totalPage && page && "hidden"} bg-purple text-[16px] font-[600] py-5 px-10 rounded-2 w-[110px] flex items-center mx-5 justify-center`} >
                        Next
                        <FaAngleRight size={17} className=' pt-2' />
                    </a>
                </div>
            </div>

        </div>

    )
}

export default NewComic