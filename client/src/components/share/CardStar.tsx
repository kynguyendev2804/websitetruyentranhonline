import { cardStarInterface } from "@/app/interface";
import { urlChapter, urlDetailComic } from "@/constant/url";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";
interface props {
    data?: cardStarInterface
}
const CardStar = ({ data }: props) => {
    if (data.chapters[0]) {
        return (
            <div className='m-10 hover:-translate-y-3 duration-200 group'>
                <a href={urlDetailComic(data?.slug)} className="pt-[137%] relative rounded-5 overflow-hidden block ">
                    <Image width={200} height={200} src={data?.img} alt={data?.name} className='absolute top-0 w-full h-auto min-h-full' />
                </a>
                <div className='text-text h-[75px] md:h-[95px] '>
                    <h4 className=' font-[600] my-8 mb-3 leading-[20px] truncate text-wrap    '>
                        <a href={urlDetailComic(data?.slug)} className=' group-hover:text-purple duration-200 text-[13.3px] truncate '>{data?.name}</a>
                    </h4>
                    <div>
                        <div className='text-13 text-[#999] '>
                            <a href={urlChapter(data?.slug, data?.chapters[0].name)} className='hover:text-white'> Chapter {data?.chapters[0].name}</a>
                        </div>
                        <div className='flex items-center '>
                            <div className='flex'>
                                {
                                    Array.from({ length: 5 }, (_, index) => {
                                        const avg = Number(data?.avgLike) / 2;
                                        return (
                                            <div key={index}>
                                                {
                                                    index < Math.floor(avg) ? (
                                                        <FaStar className='text-[#ffc700]' />
                                                    ) : avg % 1 >= 0.5 && index === Math.floor(avg) ? (
                                                        <FaStarHalfAlt className='text-[#ffc700]' />
                                                    ) : <FaRegStar className='text-[#ffc700]' />
                                                }
                                            </div>
                                        );
                                    })
                                }
                            </div>
                            <div className='text-13 text-[#999] pt-3 ml-5 italic ' >
                                {data?.avgLike}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

}

export default CardStar