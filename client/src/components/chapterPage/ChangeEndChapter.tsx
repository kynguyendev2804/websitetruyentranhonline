"use client"
import { chapterInterFace } from "@/app/interface";
import { urlChapter } from "@/constant/url";
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";


interface props {
    data: chapterInterFace,
    dataChapterName: { id: string, name: string }[],
    chapterNext: string,
    chapterPrev: string
}
const ChangeEndChapter = ({ data, dataChapterName, chapterNext, chapterPrev }: props) => {
    return (
        <div className='mt-25 pb-35   px-10 md:px-0 flex justify-between relative '>
            <div className=' h-[35px] text-textBlur flex items-center  '>
                <select onChange={(e) => { window.location.href = e.target.value }} defaultValue={'DEFAULT'} className='px-15 pr-20 py-8 bg-dark3 rounded-10 outline-none  scrollbarCss mr-10 lg:mr-0 '>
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
            </div>
            <div className='flex  '>
                <a href={urlChapter(data.story.slug, chapterPrev ?? data.name)}>
                    <div className={`${chapterPrev == null && "opacity-50 bg-dark3 bg-none"} px-10 h-[35px] rounded-l-10  flex justify-center items-center bg-bg_linear2  mx-10`}>
                        <FaArrowLeft />
                        <span className='ml-5 '>Prev</span>
                    </div>
                </a>
                <a href={urlChapter(data.story.slug, chapterNext ?? data.name)}>
                    <div className={`${chapterNext == null && "opacity-50 bg-dark3 bg-none"} px-10 h-[35px] rounded-r-10  flex justify-center items-center bg-bg_linear `}>
                        <span className='mr-5 '>Next</span>
                        <FaArrowRight />
                    </div>
                </a>
            </div>

        </div>
    )
}

export default ChangeEndChapter