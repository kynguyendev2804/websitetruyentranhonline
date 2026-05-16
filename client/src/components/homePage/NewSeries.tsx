import { comicLastestUpdateInterface } from '@/app/interface'
import Title from '@/components/share/Title'
import { urlChapter, urlDetailComic } from '@/constant/url'
import { handleDate } from '@/helper/dateHandle'
import Image from 'next/image'
import React from 'react'

const NewSeries = ({ data }: { data: comicLastestUpdateInterface[] }) => {
    return (
        <div className='mb-25'>
            <Title title={"New Series"} />
            <div className='bg-dark2 flex flex-wrap p-10 '>
                {
                  data && data.length > 0 && data.map((item, index) => {
                        if (item.chapters[0]) {
                            return (
                                <div key={index} className={`${index > 3 && "hidden lg:block "} w-1/2 md:w-1/4 lg:w-1/5 hover:scale-[1.1] duration-300`}>
                                    <div className='m-10 '>
                                        <div>
                                            <a href={urlDetailComic(item.slug)} className='pt-[137%] relative overflow-hidden rounded-5 block ' >
                                                <Image width={250} height={250} src={item.img} alt={item.name} className='absolute top-0 w-full h-auto min-h-full hover:scale-[1.1] duration-300 ' />
                                            </a>
                                            <div className='text-text  '>
                                                <h4 className='text-center font-[600] my-8 mb-7 leading-[20px] truncate '>
                                                    <a className=' hover:text-purple duration-200 ' href={urlDetailComic(item.slug)}>{item.name}</a>
                                                </h4>
                                                <ul>
                                                    <li className='mb-7 rounded-5  text-12    '>
                                                        <a href={urlChapter(item.slug, item.chapters[0].name)} className='flex justify-between' >
                                                            <span className='text-12 font-[500] rounded-10 px-7 mr-5 bg-dark3 hover:text-white hover:bg-purple text-purple '>Ch.{item.chapters[0].name}</span>
                                                            <span className='text-11 '>{handleDate(item.chapters[0].createdAt)}</span>
                                                        </a>
                                                    </li>
                                                    {
                                                        item.chapters[1] &&
                                                        <li className='mb-7 rounded-5  text-12    '>
                                                            <a href={urlChapter(item.slug, item.chapters[1].name)} className='flex justify-between' >
                                                                <span className='text-12 font-[500] rounded-10 px-7 mr-5 bg-dark3 hover:text-white hover:bg-purple text-purple '>Ch.{item.chapters[1].name}</span>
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
        </div>
    )
}

export default NewSeries