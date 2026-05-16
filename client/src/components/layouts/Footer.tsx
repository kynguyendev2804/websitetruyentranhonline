import { nameSite } from '@/constant/shareItem'
import React from 'react'

const Footer = () => {
    return (
        <footer className='pt-[30px] bg-dark2 '>
            <div className='bg-purple mb-30 '>
                <div className='text-center flex flex-wrap justify-center py-10 font-bold text-white uppercase '>
                    <a href='/' className=' px-15 md:px-25 font-medium hover:text-textHover ease-in duration-150   '>
                        Home
                    </a>

                    <a href='/about-us' className=' px-15 md:px-25 font-medium hover:text-textHover ease-in duration-150   '>
                        About Us
                    </a>

                    <a href='/contact' className=' px-15 md:px-25 font-medium hover:text-textHover ease-in duration-150  '>
                        Contact Us
                    </a>
                    <a href='/privacy-policy' className=' px-15 md:px-25 font-medium hover:text-textHover ease-in duration-150 hidden md:block '>
                        Privacy-policy
                    </a>

                </div>
            </div>
            <div className='pb-[50px] px-15 text-center max-w-[700px] mx-auto text-13 text-[#a3a3a3]   '>
                © 2025 {nameSite} Inc. All rights reserved
            </div>
        </footer>
    )
}

export default Footer