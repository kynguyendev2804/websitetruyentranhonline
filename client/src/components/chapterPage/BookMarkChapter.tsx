"use client"
import { chapterInterFace } from "@/app/interface";
import { urlDetailComic } from "@/constant/url";
import { BookMarkContext } from "@/context/bookmarkContext";
import { useContext, useEffect, useState } from "react";
import { FaBookmark } from "react-icons/fa6";
import { IoInformationCircle } from "react-icons/io5";
// import { FaCheck } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import { HistoryContext } from "@/context/historyConText";
const BookMarkChapter = ({ data }: { data: chapterInterFace }) => {
    const [exitBookMark, setExitBookMark] = useState(false)
    const { addbookMark, deleteBookMark }: any = useContext(BookMarkContext)
    const { addHistory }: any = useContext(HistoryContext)
    const handdleData = {
        id: data.story.id,
        name: data.story.name,
        slug: data.story.slug,
        img: data.story.img,
        avgLike: data.story.avgLike,
        chapters: [{
            name: data.name,
        }]
    }

    useEffect(() => {
        if (typeof window !== "undefined") {
            try {
                const exitFl = window?.localStorage?.getItem('bookMark')
                if (exitFl) {
                    const haddle = JSON.parse(exitFl)
                    const exit = haddle.filter((item: any) => item.id == data.story.id)
                    if (exit.length > 0) {
                        setExitBookMark(true)
                    }
                }
                const addHis = async () => {
                    const exitHistory = localStorage?.getItem('history')
                    if (exitHistory) {
                        addHistory(handdleData)
                    } else {
                        addHistory(handdleData)
                    }
                }
                addHis()
            } catch (error) {
                console.log(error);
            }
        }
    }, [])
    const handleBookMark = async () => {
        try {
            setExitBookMark(!exitBookMark)
            const exit = localStorage.getItem('bookMark')
            if (exit) {
                let haddle: [{ id: string }] = JSON.parse(exit)
                const exitStory = haddle.filter((item, index) => {
                    return (
                        item.id == data.story.id
                    )
                })
                if (exitStory.length > 0) {
                    deleteBookMark(data.story.id)
                    return
                } else {
                    addbookMark(handdleData)
                }
            } else {
                addbookMark(handdleData)
            }
        } catch (error) {
            console.log(error);
            localStorage.removeItem("bookMark")
        }
    }
    const handleRemoveBookMark = () => {
        deleteBookMark()
        setExitBookMark(false)
    }
    return (
        <div className='inline-block'>
            <div className={`w-[30px] h-[30px] flex items-center justify-center bg-white text-black hover:bg-black hover:text-white ease-in duration-150 rounded-full mr-10 float-left`}>
                {
                    exitBookMark ?
                        <FaCheck title="remove bookmark" onClick={() => { handleBookMark() }} size={15} />
                        :
                        <FaBookmark title="bookmark" onClick={() => { handleBookMark() }} size={15} />

                }
            </div>
            <div className='w-[30px] h-[30px] flex items-center justify-center bg-white text-black hover:bg-black hover:text-white ease-in duration-150 rounded-full float-right  '>
                <a title="infor" href={urlDetailComic(data.story.slug)}>
                    <IoInformationCircle size={25} />
                </a>
            </div>
        </div>
    )
}

export default BookMarkChapter