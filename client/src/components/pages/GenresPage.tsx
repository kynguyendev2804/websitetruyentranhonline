
import { genresInterFace } from '@/app/interface';
import Title from '@/components/share/Title'
import CardStar from '../share/CardStar';
import { FaAngleRight } from "react-icons/fa";
import { FaAngleLeft } from "react-icons/fa";
import { urlCategory } from '@/constant/url';


interface props {
    data: genresInterFace,
    page?: {
        totalPage: number,
        numberPage: number
    }
}
const GenresPage = ({ data, page }: props) => {
    return (
        <div className=' mb-[70px]   '>
            <div className='lg:container lg:pt-[50px]   '>
                <Title title={data.data.name} />
                <div className=' bg-dark2'>
                    <div className='flex flex-wrap p-10 '>
                        {
                            data.data.StoryCategories.map((item, index) => {
                                return (
                                    <div key={index} className={`lg:w-[14.28571428571429%] md:w-1/6 w-1/3 `}>
                                        <CardStar data={item.story} />
                                    </div>
                                )
                            })

                        }
                    </div>
                    <div className='py-15 pb-35 text-center flex items-center justify-center  '>
                        <a href={`${urlCategory(data.data.slug)}?page=${Number(page?.numberPage) - 1}`} className={`${page?.numberPage == 1 && "hidden"} bg-purple text-[16px] font-[600] py-5 px-10 rounded-2 w-[110px] flex items-center mx-5 justify-center`} >
                            <FaAngleLeft size={17} className=' pt-2' />
                            Previous
                        </a>
                        <a href={`${urlCategory(data.data.slug)}?page=${Number(page?.numberPage || 1) + 1}`} className={`${page?.numberPage == page?.totalPage && "hidden"} bg-purple text-[16px] font-[600] py-5 px-10 rounded-2 w-[110px] flex items-center mx-5 justify-center`} >
                            Next
                            <FaAngleRight size={17} className=' pt-2' />
                        </a>
                    </div>
                </div>


            </div>
        </div>
    )
}

export default GenresPage
