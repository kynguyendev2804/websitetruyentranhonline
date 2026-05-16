"use client"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCoverflow, Autoplay, } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Image from 'next/image';
import { FaLongArrowAltRight } from "react-icons/fa";
import { bannerInterface } from '@/app/interface';
import { urlCategory, urlDetailComic } from '@/constant/url';

const Banner = ({ data }: { data: bannerInterface[] }) => {
    return (
        <div className='md:container  '>
            <Swiper
                grabCursor={true}
                slidesPerView={1}
                modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
                pagination={{
                    clickable: true,
                }}
            >
                {
                   data && data.length > 0 && data.map((item, index) => {
                        return (
                            <SwiperSlide key={index}  >
                                <div className='h-[200px] md:h-[350px]  relative '>
                                    <div className='bg-[#221630] opacity-[0.6] absolute top-0 left-0 w-full h-full z-[9]  ' />
                                    <div className='ml-[80px] pl-30 md:max-w-[48%] max-w-[70%] text-ellipsis lg:ml-[50px] md:ml-25 md:px-15 absolute bottom-0 top-[44%] translate-y-[-50%] z-10 '>
                                        {/* <div className='mb-3 font-[600] text-[18px] hidden md:block '>
                                            Chapter: 173
                                        </div> */}
                                        <div className='md:mb-20 mb-10'>
                                            <a href={urlDetailComic(item.story.slug)} className='max-w-full' >
                                                <h4 className='font-[600] text-[18px] md:text-[26px] truncate '>{item.story.name}</h4>
                                                <div className='mb-20 max-h-[48px] md:max-h-[65px] leading-[1.6]  overflow-hidden    '>
                                                    <p className=''>{item.story.des}</p>
                                                </div>
                                            </a>
                                        </div>

                                        <div className='mb-8 hidden md:block  '>
                                            <div className='pr-20 text-11 flex flex-wrap '>
                                                {
                                                    item.story.categories.map((item, index) => {
                                                        return (
                                                            <a key={index} href={urlCategory(item.slug)}
                                                                className='px-10 py-2 rounded-5 border border-[rgba(255,255,255,0.6)] mb-4 mr-3  hover:bg-white hover:text-black duration-200 '>
                                                                {item.name}
                                                            </a>
                                                        )
                                                    })
                                                }
                                            </div>
                                        </div>
                                        <div className='pr-40'>
                                            <div className='md:mt-[23px] mt-15 '>
                                                <a href={urlDetailComic(item.story.slug)} className=' font-medium text-black px-20 py-8 bg-yellow rounded-4 inline-flex items-center     '>
                                                    Start Reading
                                                    <FaLongArrowAltRight className='ml-3' />
                                                </a>
                                            </div>
                                        </div>

                                    </div>
                                    <div className='absolute lg:top-[-58px] md:top-0 top-[38px] lg:right-[12%] md:right-0 left-[20px] md:left-auto  z-10 lg:w-[390px] md:w-[250px] w-[70px] h-[95px] rounded-5 md:rounded-none md:h-[538px] overflow-hidden transform lg:rotate-12 shadow-sm   '>
                                        <a href={urlDetailComic(item.story.slug)}>
                                            <Image height={200} width={200} src={item.story.img} alt={item.story.name} className='absolute top-0 w-full h-auto min-h-full ' />
                                        </a>
                                    </div>
                                    <div style={{ backgroundImage: `url(${item.story.img})` }} className={` min-h-[350px] blur bg-contain bg-no-repeat md:bg-cover bg-[50%_35%]`} />
                                </div>
                            </SwiperSlide>
                        )
                    })
                }

            </Swiper>

        </div>
    )
}

export default Banner