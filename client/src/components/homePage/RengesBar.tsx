import { categoryInterFace } from '@/app/interface';
import { urlCategory } from '@/constant/url';
import React from 'react'
import { FaCaretRight } from "react-icons/fa";


const RengesBar = ({ data }: { data: categoryInterFace[] }) => {
    return (
        <div className='md:container hidden lg:block '>
            <div className='bg-bg_linear px-30 mt-10 flex justify-between items-center relative '>
                <div className='flex text-16 text-white uppercase   '>
                    {
                        data.map((item, index) => {
                            if (item.hot) {
                                return (
                                    <a key={index} href={urlCategory(item.slug)} className='flex items-center justify-center px-20 h-[50px] hover:text-purple duration-150    ' >{item.name}</a>
                                )
                            }
                        })
                    }
                    <div className='group  '>
                        <p className='flex items-center justify-center cursor-pointer  px-20 h-[50px] hover:text-purple duration-150 font-medium  ' >More
                            <FaCaretRight className='ml-1' />
                        </p>
                        <ul className='hidden group-hover:flex absolute left-0 top-[50px] bg-dark2  w-full border-b-3 py-[17px] px-10  flex-wrap z-10 '>
                            {
                                data.map((item, index) => {
                                    if (item.hot == null) {
                                        return (
                                            <li key={index} className='flex' >
                                                <a href={urlCategory(item.slug)} className='px-20 py-6 hover:text-purple duration-200 '>{item.name}</a>
                                            </li>
                                        )
                                    }
                                })
                            }

                        </ul>
                    </div>


                </div>
                {/* <div>
                    <a href="asd" className='px-15 py-5 rounded-20 border-2  hover:bg-white hover:text-black duration-200 mr-10  ' >Sigh in</a>
                    <a href="asd" className='px-15 py-5 rounded-20 border-2  hover:bg-white hover:text-black duration-200  ' >Sigh up</a>
                </div> */}

            </div>
        </div>
    )
}

export default RengesBar