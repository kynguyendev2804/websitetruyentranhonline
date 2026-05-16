"use client"
import { chapterInterFace } from "@/app/interface"
import { urlChapter, urlDetailComic } from "@/constant/url"
import BookMarkChapter from "./BookMarkChapter"
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";

interface props {
    data: chapterInterFace,
    dataChapterName: { id: string, name: string }[],
    chapterNext: string,
    chapterPrev: string
}
const InforChapter = ({ data, dataChapterName, chapterNext, chapterPrev }: props) => {
    return (
        <div className='mb-20 md:mb-35 relative '>
            <div className='lg:flex lg:justify-between  ' >
                <div className='py-10 text-textBlur bg-dark2 mb-15 lg:mb-0 flex flex-wrap  '>
                    <a className="hover:text-white " href="/">
                        <span>Home</span>
                    </a>
                    <span className="px-5"> - </span>
                    <a className="hover:text-white " href={urlDetailComic(data.story.slug)}>
                        <span>{data.story.name}</span>
                    </a>
                    <span className="px-5"> - </span>
                    {/* asd */}
                    <div className="hover:text-white cursor-pointer " >
                        <span>Chapter {data.name}</span>
                    </div>
                </div>
                <BookMarkChapter data={data} />
            </div>
            <div className=' lg:flex lg:justify-between flex items-center lg:my-20 absolute lg:relative right-0 bottom-0  '>
                {/* <div className='float-left h-[35px] lg:hidden ' >
                                <FaBars size={25} className='h-full ' />
                            </div> */}
                {/* hidden lg:block */}
                <select onChange={(e) => { window.location.href = e.target.value }} defaultValue={'DEFAULT'} className='px-15 pr-20 py-8 bg-dark3 rounded-5 outline-none  scrollbarCss mr-10 lg:mr-0 '>
                    {
                        dataChapterName.map((item, index) => {
                            return (
                                <option key={index} value={item.name == data.name ? "DEFAULT" : urlChapter(data.story.slug, item.name)}>
                                    Chapter {item.name}
                                </option>
                            )
                        })
                    }

                </select>

                <div className='lg:flex inline-block  '>
                    <a href={urlChapter(data.story.slug, chapterPrev ?? data.name)}>
                        <div className={`${chapterPrev == null && "opacity-50 bg-dark3 bg-none"} float-left  h-[35px] px-10 rounded-l-10 flex justify-center items-center bg-bg_linear2  mx-10`}>
                            <FaArrowLeft />
                            <span className='ml-5 hidden md:block'>Prev</span>
                        </div>
                    </a>
                    <a href={urlChapter(data.story.slug, chapterNext ?? data.name)}>
                        <div className={`${chapterNext == null && "opacity-50 bg-dark3 bg-none"} float-right h-[35px] px-10 rounded-r-10 flex justify-center items-center bg-bg_linear `}>
                            <span className='mr-5 hidden md:block'>Next</span>
                            <FaArrowRight />
                        </div>
                    </a>
                </div>
            </div>

        </div>
    )
}

export default InforChapter