import Comment from '@/components/DetailPage/Comment';
import { chapterInterFace } from "@/app/interface";
import InforChapter from "../chapterPage/InforChapter";
import ChangeEndChapter from "../chapterPage/ChangeEndChapter";
import Image from "next/image";
import ScrollTop from '../chapterPage/ScrollTop';


interface props {
    data: chapterInterFace,
    dataChapterName: { id: string, name: string }[]
}
const ChapterPage = ({ data, dataChapterName }: props) => {
    let chapterNext = null
    let chapterPrev = null
    dataChapterName.map((item, index) => {
        if (item.name == data.name) {
            if (dataChapterName[index - 1]) {
                chapterNext = dataChapterName[index - 1].name
            }
            if (dataChapterName[index + 1]) {
                chapterPrev = dataChapterName[index + 1].name
            }
        }
    })

    const dataCmt = { name: data.story.name + "chapter " + data.name, slug: data.story.slug + data.name }
    return (
        <div className='py-40 bg-dark2'>
            <div className='lg:container'>
                <div className='px-15 md:px-20 lg:px-[80px] '>
                    <h1 className=' text-[24px] text-white font-[600] mb-15  '>
                        {data.story.name} - Chapter {data.name}
                    </h1>
                    <InforChapter data={data} dataChapterName={dataChapterName} chapterNext={chapterNext} chapterPrev={chapterPrev} />
                </div>
                <div className='w-full px-15 md:px-20 lg:w-[700px] mx-auto lg:pt-40 '>
                    {
                        data.img.split(',').map((item, index) => {
                            return (
                                <Image key={index} width={500} height={500}
                                    unoptimized={true}
                                    priority={index == 0 || index == 1 ? true : false}
                                    sizes="(max-width: 768px) 100vw, 700px"
                                    src={item}
                                    alt={`${data.story.name} picture ${index + 1}`}
                                    className='w-full h-auto' />
                            )
                        })
                    }
                    <ChangeEndChapter data={data} dataChapterName={dataChapterName} chapterNext={chapterNext} chapterPrev={chapterPrev} />
                </div>
                <div className='px-15'>
                    <Comment data={dataCmt} />
                </div>
            </div >
            <ScrollTop />
        </div >
    )
}

export default ChapterPage