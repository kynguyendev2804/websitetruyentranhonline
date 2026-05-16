"use client"
import { urlChapter } from "@/constant/url"
import TitleIcon from "../share/TitleIcon"
import { formatTime } from "@/helper/dateHandle"
import { detailComicInterFace } from "@/app/interface"
import { useState } from "react"

const ListChapter = ({ data }: { data: detailComicInterFace }) => {
    const [listChapter, setListChapter] = useState(data.chapters)
    const handleFillerChap = (e: any) => {
        const chap = data.chapters.filter((item, index) => {
            const name = item.name.toString()
            if (name.includes(e)) {
                return (item)
            }
        })
        setListChapter(chap)
    }
    return (
        <div>
            <TitleIcon title={"LATEST MANGA RELEASES"} />
            <div className='mb-[35px] '>
                <input onChange={(e) => { handleFillerChap(e.target.value) }} placeholder='Search chapter... enter chapter number' className='px-15 py-10 mb-20 w-full bg-dark3 outline-none ' />
                <ul className='flex flex-wrap max-h-[432px] overflow-y-auto scrollbarCss'>
                    {
                        listChapter.map((item, index) => {
                            return (
                                <li key={index} className='w-1/2 p-5'>
                                    <div className='bg-black px-15 py-10 '>
                                        <a href={urlChapter(data.slug, item.name)} className='text-16 font-medium hover:text-purple '> Chapter {item.name} </a>
                                        <p className='text-12 text-[#888888] '>
                                            {formatTime(item.createdAt)}
                                        </p>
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

export default ListChapter