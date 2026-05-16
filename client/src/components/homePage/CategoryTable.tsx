import { categoryInterFace } from '@/app/interface'
import Title from '@/components/share/Title'
import { urlCategory } from '@/constant/url'
import React from 'react'

const CategoryTable = ({ data }: { data: categoryInterFace[] }) => {
    return (
        <div className='lg:min-w-[30%] '>
            <Title title={"Genres"} />
            <ul className='bg-dark2 py-5 pb-15 flex flex-wrap relative border-t border-[#312f40] '>
                <div className='absolute w-[1px] h-full top-0 bottom-0 left-1/3 bg-[#312f40] '>
                </div>
                {
                  data && data.length > 0 && data.map((item, index) => {
                        return (
                            <li key={index} className='px-15 py-4 w-1/3 text-13  truncate '>
                                <a href={urlCategory(item.slug)} className='hover:text-purple duration-150 truncate ' >
                                    {item.name}x
                                </a>
                            </li>
                        )
                    })
                }
                <div className='absolute w-[1px] h-full top-0 bottom-0 right-1/3 bg-[#312f40] '>
                </div>

            </ul>
        </div>
    )
}

export default CategoryTable