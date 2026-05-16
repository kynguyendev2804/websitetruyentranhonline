"use client"
import { searchDataInterface } from "@/app/interface";
import { urlDetailComic } from "@/constant/url";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaTimesCircle } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";

interface props {
    setOpenSearch: any,
    openSearch: any
}
let timeout: any = null

const SearchForm = ({ setOpenSearch, openSearch }: props) => {
    const [valueSearch, setValueSearch] = useState('')
    const [dataSearch, setDataSearch] = useState<searchDataInterface[]>(null)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const text = valueSearch?.trim()
    const textHandle = text?.replace(/ /g, "-")


    const { mutateAsync, isPending } = useMutation({
        mutationFn: () => axios.get(`${process.env.url_backend_axios}/comic/fillter?q=${textHandle}`)
    })
    const handleSearch = async () => {
        try {
            setLoading(true)
            clearTimeout(timeout)
            timeout = setTimeout(async () => {
                if (valueSearch.length > 1) {
                    mutateAsync().then(res => {
                        setDataSearch(res.data.data)
                    })
                } else {
                    setDataSearch(null)
                }
                setLoading(false)

            }, 700);
        } catch (error) {
            console.log(error);
        }
    }
    const searchSubmid = (e: any) => {
        try {
            let queryParams
            let routeParams
            if (valueSearch) {
                if (typeof window !== "undefined") {
                    queryParams = new URLSearchParams(window?.location.search);
                    if (queryParams.has("s")) {
                        queryParams.set("s", textHandle);
                    } else {
                        queryParams.append("s", textHandle);
                    }
                    setValueSearch("")
                    setDataSearch(null)
                    let path = window?.location.origin + "/search?" + queryParams.toString();
                    router.push(`${path}`);
                    setOpenSearch(false)
                }
            }
            // clear()
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div className={`${openSearch ? "block" : "hidden md:block"} md:w-[200px] lg:w-[270px] ml-auto  md:flex md:relative absolute top-0 left-0 w-full my-8 md:my-0 px-10 md:px-0`}>
            <form action={searchSubmid} className='relative w-full'>
                <input type="text" placeholder='Search' autoComplete='off'
                    onChange={(e) => { setValueSearch(e.target.value) }}
                    onKeyUp={() => { handleSearch() }}
                    value={valueSearch}
                    className='h-[34px] py-6 px-12 bg-[#17151b] rounded-[50px] outline-none w-full  ' />
                <button type='submit' className='text-[#555] hidden md:block absolute cursor-pointer top-0 md:right-[7px] right-0 px-7 h-[36px] '>
                    <FaSearch size={17} className='font-bold text-white ' />
                </button>
                <div className='text-[#555] flex items-center absolute cursor-pointer top-0 md:right-[7px] right-0 px-7 h-[36px] '>
                    <FaTimesCircle onClick={() => { setOpenSearch(!openSearch) }} size={20} className='font-bold text-[#ccc] md:hidden ' />
                </div>
            </form>
            {
                dataSearch &&
                <div className='lg:absolute lg:w-[270px] fixed w-full lg:top-[45px] top-[50px] py-10 px-10 lg:rounded-10 overflow-hidden shadow-md  left-0 bg-dark2  block z-20 '>
                    <ul>
                        {
                            dataSearch && dataSearch.map((item, index) => {
                                const lengthCategories = item.categories.length
                                return (
                                    <li key={index} className='p-10 border-b border-[#373543] hover:bg-dark3 group '>
                                        <a href={urlDetailComic(item.slug)} className='flex'>
                                            <div className='h-[70px] w-[50px] min-w-[50px] mr-10 rounded-3 overflow-hidden '>
                                                <Image height={100} width={100} src={item.img} alt={item.name} className='w-full h-auto min-h-full' />
                                            </div>
                                            <div>
                                                <div className='text-[0.95em] font-medium group-hover:text-purple '>
                                                    {item.name}
                                                </div>
                                                <div className='text-12 text-textBlur group-hover:text-white  '>
                                                    <span>
                                                        Ch. {item.chapters[0]?.name}
                                                    </span>
                                                    <br />
                                                    <span className='max-h-[35px] overflow-hidden text-ellipsis block '>
                                                        {item.categories.map((item, index) => {
                                                            return (
                                                                index + 1 != lengthCategories ? item.name + ", " : item.name
                                                            )
                                                        })}
                                                    </span>
                                                </div>

                                            </div>
                                        </a>
                                    </li>
                                )
                            })
                        }
                    </ul>
                </div>
            }

        </div>
    )
}

export default SearchForm