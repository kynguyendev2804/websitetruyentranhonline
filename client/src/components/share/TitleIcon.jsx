import React from 'react'
import { FaStar } from "react-icons/fa";
import { IoMdChatbubbles } from "react-icons/io";

const TitleIcon = ({ title }) => {
    return (
        <div className=' mb-[35px]  '>
            <div className='flex items-center text-16 font-bold text-white  '>
                <div className='bg-bg_linear w-[30px] h-[30px] flex items-center justify-center relative  '>
                    {
                        title == "MANGA DISCUSSION" ?
                            <IoMdChatbubbles size={16} className='text-white ' />
                            :
                            <FaStar size={16} className='text-white ' />

                    }
                    <div className='absolute w-0 h-0 left-full top-1/2  border-y-5 border-y-transparent border-l-5 border-l-purple translate-y-[-50%] ' />
                </div>
                <h5 className='border-b-2 border-[#7b7b7b]  pl-15 h-[30px] w-full '>
                    {title}
                </h5>
            </div>
        </div>
    )
}

export default TitleIcon