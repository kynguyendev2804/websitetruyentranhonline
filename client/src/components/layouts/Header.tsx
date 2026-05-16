"use client"
import React, { useState } from 'react'
import { FaBars } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { GrClose } from "react-icons/gr";
import SearchForm from '../form/SearchForm';
import { FaCaretRight } from "react-icons/fa";
import { MdMoreVert } from "react-icons/md";
import { categoryInterFace } from '@/app/interface';
import { urlCategory } from '@/constant/url';
import Image from 'next/image';
const Header = ({ dataGenres }: { dataGenres: categoryInterFace[] }) => {
    const [openMenu, setOpenMenu] = useState(false)
    const [openSearch, setOpenSearch] = useState(false)
    const [openGenres, setOpenGenres] = useState(false)
    return (
        <header className=' bg-bg_linear text-white  '>
            <div className='flex container items-center relative '>
                <div className='h-[36px] flex items-center mr-10 mt-10 lg:hidden   '>
                    <FaBars onClick={() => { setOpenMenu(!openMenu) }} size={24} className='' />
                </div>
                {
                    <>
                        <div className={`lg:hidden fixed top-0 ${openMenu ? 'left-0' : "left-[-260px]"} ease-in-out duration-300  w-[260px] h-full bg-bg_linearMenu z-50`}>
                            <div className='mt-25 mb-[18px] h-[40px] block  '>
                                <button className=' px-6 mx-auto block'>
                                    <GrClose onClick={() => { setOpenMenu(!openMenu) }} size={30} className={`transform duration-500 ${openMenu ? "rotate-0" : "rotate-180"} `} />
                                </button>
                            </div>
                            {/* <div className='flex justify-center ' >
                                <a href="asd" className='px-20 py-5 border-2 border-white rounded-[30px] font-medium hover:bg-white hover:text-black mr-5   '>
                                    Sigh in
                                </a>
                                <a href="asd" className='px-20 py-5 border-2 border-white rounded-[30px] font-medium hover:bg-white hover:text-black   '>
                                    Sigh up
                                </a>
                            </div> */}
                            <div>
                                <ul className='px-30 font-medium '>
                                    <li className='py-25 border-b border-[rgba(250,247,250,0.3)]'>
                                        <a href="/">HOME </a>
                                    </li>
                                    <li className='py-25 border-b border-[rgba(250,247,250,0.3)]'>
                                        <a href="/reading-history">Reading History </a>
                                    </li>
                                    <li className='py-25 border-b border-[rgba(250,247,250,0.3)]'>
                                        <a href="/bookmark">Bookmark </a>
                                    </li>
                                    <li className='py-25 border-b border-[rgba(250,247,250,0.3)]'>
                                        <a href="/about-us">About Us </a>
                                    </li>
                                    <li className='py-25'>
                                        <a href="/contact">Contact Us </a>
                                    </li>
                                    <li className='py-25'>
                                        <a href="https://fesmanhwa.com/">Read Manhwa 18+</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div onClick={() => { setOpenMenu(!openMenu) }} className={`${openMenu ? "fixed" : "hidden"} top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] z-[20] `} />
                    </>

                }
                <div className='lg:my-5 mr-20'>
                    <a href="/">
                        <Image width={146} height={45} src={"/ShinManhwa-removebg-cut.png"} alt='logo baner' className='max-h-[45px] m-3 hover:scale-[1.1] duration-150 ease-in-out  ' />
                    </a>
                </div>

                <div className='md:hidden  cursor-pointer ml-auto rounded-[50%] w-[35px] h-[35px] text-center bg-[rgba(0,0,0,.1)] flex items-center justify-center  '>
                    <FaSearch onClick={() => { setOpenSearch(!openSearch) }} />
                </div>
                <ul className='hidden lg:flex '>
                    <li className='mx-5 '>
                        <a href="/" className='px-10 h-[66px] text-center leading-[66px] text-16 font-[500] hover:text-black ease-in duration-150 ' >Home</a>
                    </li>
                    <li className='mx-5 '>
                        <a href="/reading-history" className='px-10 h-[66px] text-center leading-[66px] text-16 font-[500] hover:text-black ease-in duration-150 ' >Reading History</a>
                    </li>
                    <li className='mx-5 '>
                        <a href="/bookmark" className='px-10 h-[66px] text-center leading-[66px] text-16 font-[500] hover:text-black ease-in duration-150 ' >Bookmark</a>
                    </li>
                </ul>

                <SearchForm setOpenSearch={setOpenSearch} openSearch={openSearch} />
            </div>

            <div className=' h-[50xp] w-full bg-black px-15 md:px-20 lg:px-0   '>
                <div className='lg:container lg:px-20 ' >
                    <ul className={` pr-[60px] uppercase font-medium py-5 md:py-10 flex flex-wrap relative ${!openGenres && "max-h-[41px] md:max-h-[51px]  overflow-hidden md:overflow-visible "} px-5  `}>
                        {
                       dataGenres && dataGenres.length > 0 && dataGenres.map((item, index) => {
                                if (item.hot) {
                                    return (
                                        <li key={index} className='pr-30 lg:pr-40 block py-5 hover:text-purple '>
                                            <a href={urlCategory(item.slug)} >{item.name}</a>
                                        </li>
                                    )
                                }
                            })
                        }
                        <li className='pr-30 py-5 group'>
                            <div className='flex items-center font-bold cursor-pointer select-none '>
                                more
                                <FaCaretRight size={16} />
                            </div>
                            <div className=' pt-15 absolute top-[cacl(100%-10px)]  left-0 w-full z-[999999999999] hidden group-hover:flex  '>
                                <ul className='bg-dark2 flex flex-wrap  py-10 border-b-2'>
                                    {
                                   dataGenres && dataGenres.length > 0 && dataGenres.map((item, index) => {
                                            if (item.hot == null) {
                                                return (
                                                    <li key={index} className='px-20 py-7 hover:text-purple '>
                                                        <a href={urlCategory(item.slug)} >{item.name}</a>
                                                    </li>
                                                )
                                            }
                                        })
                                    }
                                </ul>

                            </div>
                        </li>

                        <li className=' absolute right-2 top-[6px] block md:hidden  '>
                            {
                                openGenres
                                    ?
                                    <GrClose size={22} onClick={() => { setOpenGenres(!openGenres) }} className='mt-5' />
                                    :
                                    <MdMoreVert size={28} onClick={() => { setOpenGenres(!openGenres) }} />
                            }

                        </li>
                    </ul>
                </div>

            </div>
        </header>

    )
}

export default Header