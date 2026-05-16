
import { IoMdChatbubbles } from "react-icons/io";
import Comment from '@/components/DetailPage/Comment';
import { FaChevronRight } from "react-icons/fa";
import ReadingHistory from '@/components/DetailPage/ReadingHistory';
import TitleIcon from '@/components/share/TitleIcon';
import { detailComicInterFace } from "@/app/interface";
import { handleNumber } from "@/helper/dateHandle";
import { urlCategory, urlChapter } from "@/constant/url";
import Image from "next/image";
import ListChapter from "../DetailPage/ListChapter";
import ButtonBookMark from "../DetailPage/ButtonBookMark";


import RatingStar from "../DetailPage/RatingStar";


interface props {
    data: detailComicInterFace,
}
const DetailPage = ({ data }: props) => {
    return (
        <div className='py-20 bg-dark2  text-text '>
            <div className='bg-black'>
                <div className='px-15 pt-20 lg:container'>
                    <ul className='flex items-center  '>
                        <li>
                            <a href="/">
                                Home
                            </a>
                        </li>
                        <li className='mx-5'>
                            <FaChevronRight size={12} />
                        </li>
                        <li className="truncate">
                            {data.name}
                        </li>
                    </ul>
                    <div>
                        <h1 className='text-20 my-15 font-medium text-purple '>
                            {data.name}
                        </h1>
                    </div>
                    <div className='pt-15 pb-[50px] lg:flex '>
                        <div className='flex lg:mr-30'>
                            <div className='p-15 bg-dark2 mx-auto mb-20 lg:mb-0 '>
                                <div className=' w-[193px] h-[278px] overflow-hidden '>
                                    <Image width={193} height={278} src={data.img} alt={data.name} className='w-full h-auto min-h-full ' />
                                </div>
                            </div>
                        </div>
                        <div className=' pt-20 px-10 lg:px-20 lg:bg-dark2 text-16 w-full '>
                            <div className='lg:flex justify-between '>
                                <div>
                                    <div className='flex items-center '>
                                        <RatingStar data={data} />
                                        <div className='text-[24px] text-white font-medium pt-3 ml-10 ' >
                                            {data.avgLike}
                                        </div>
                                    </div>
                                    <div className='mb-10 flex items-center '>
                                        <h5 className='text-16 font-medium text-white mr-10 '>
                                            Rating
                                        </h5>
                                        <div className='pt-2'>
                                            Average {Math.floor(Number(data.avgLike) / 2)} / 5 out of {data.like}
                                        </div>
                                    </div>
                                    <div className='mb-10 flex items-center '>
                                        <h5 className='text-16 font-medium text-white mr-10 '>
                                            Rank
                                        </h5>
                                        <div className='pt-2'>
                                            N/A, it has {handleNumber(data?.rankView?.view ?? 2)} views
                                        </div>
                                    </div>
                                    <div className='mb-10 '>
                                        <h5 className='text-16 font-medium text-white mr-10 '>
                                            Genre(s)
                                        </h5>
                                        <ul className='pt-2 flex flex-wrap'>
                                            {
                                                data.categories.map((item, index) => {
                                                    return (
                                                        <li key={index} className='mr-6 hover:text-purple '>
                                                            <a href={urlCategory(item.slug)}>{item.name}{index + 1 != data.categories.length && ", "}</a>
                                                        </li>
                                                    )
                                                })
                                            }
                                        </ul>
                                    </div>

                                    <div className='mb-10 flex items-center '>
                                        <h5 className='text-16 font-medium text-white mr-10 '>
                                            Status
                                        </h5>
                                        <div className='pt-2'>
                                            Ongoing
                                        </div>
                                    </div>

                                </div>

                                <div className='mt-25 flex text-14 lg:items-center '>
                                    <div className='flex'>
                                        <div className='w-1/2 border-r border-dark3 px-15 '>
                                            <div className='flex justify-center my-5 '>
                                                <IoMdChatbubbles size={30} />
                                            </div>
                                            <div className='text-center'>
                                                Comments
                                            </div>
                                        </div>
                                        <ButtonBookMark data={data} />
                                    </div>
                                </div>
                            </div>

                            <div className='text-white font-medium flex justify-center lg:justify-start text-14 mt-30 lg:mt-10  '>
                                <a href={urlChapter(data.slug, data.chapters[data.chapters.length - 1].name)} className='p-10  bg-bg_linear2 lg:bg-black rounded-5 mr-15 ' >
                                    Read First
                                </a>
                                <a href={urlChapter(data.slug, data.chapters[0].name)} className='p-10  bg-bg_linear lg:bg-black rounded-5 ' >
                                    Read Last
                                </a>
                            </div>

                        </div>


                    </div>


                </div>
            </div>

            <div className='pt-30 px-15 bg-dark2 lg:container lg:flex '>
                <div className='lg:w-3/4 lg:mr-30'>
                    <div>
                        <TitleIcon title={"Manga Descriptions"} />
                        <div className='mb-[35px] '>
                            {/* <p className='mb-15'>
                                Read manhwa Marriage Situation / Marriage Circumstances / 結婚事情 / 结婚请求 / 결혼 사정
                            </p> */}
                            <p className="leading-[1.8] ">
                                {data.des}
                            </p>
                        </div>
                    </div>
                    <ListChapter data={data} />

                    <Comment data={data} />
                </div>
                <div className='lg:w-1/4'>
                    <ReadingHistory />
                </div>

            </div>



        </div >
    )
}

export default DetailPage