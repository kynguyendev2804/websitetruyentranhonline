"use client"
import CardStar from '@/components/share/CardStar';
import { sliderInterFace } from '@/app/interface';
const Slider = ({ data }: { data: sliderInterFace[] }) => {
    return (
        <div className=' lg:container mb-25 '>
            <div className=' bg-bg_linear flex px-15 '>
                <h2 className='mt-15 py-5 px-20 bg-dark2  rounded-t-5 text-15 leading-[20px] relative font-[600]  '>
                    Popular Today
                </h2>
            </div>
            <div className='p-10 bg-dark2 flex flex-wrap '>
                {
                    data && data.map((item, index) => {
                        return (
                            <div key={index} className={`${index > 8 && index < 12 && "hidden md:block "} ${index > 11 && "hidden lg:block "} lg:w-[14.28571428571429%] md:w-1/6 w-1/3 `}>
                                <CardStar data={item.story} />
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}


export default Slider