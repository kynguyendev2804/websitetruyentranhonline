"use client"
import { detailComicInterFace } from "@/app/interface";
import { BookMarkContext } from "@/context/bookmarkContext";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { FaBookmark } from "react-icons/fa6";

const ButtonBookMark = ({ data }: { data: detailComicInterFace }) => {
    const [exitBookMark, setExitBookMark] = useState(false)
    const [numberBookMark, setNumberBookMark] = useState(Number(data.follow))
    const { addbookMark, deleteBookMark }: any = useContext(BookMarkContext)
    const handleBookMark = async () => {
        const handdleData = {
            id: data.id,
            name: data.name,
            slug: data.slug,
            img: data.img,
            avgLike: data.avgLike,
            chapters: [data.chapters[0]]
        }
        try {
            setExitBookMark(!exitBookMark)
            const exit = localStorage.getItem('bookMark')
            if (exit) {
                let haddle = JSON.parse(exit)
                const exitStory = haddle.filter((item: any) => {
                    return (
                        item.id == data.id
                    )
                })
                if (exitStory.length > 0) {
                    setNumberBookMark(numberBookMark - 1)
                    deleteBookMark(data.id)
                    return
                } else {
                    setNumberBookMark(numberBookMark + 1)
                    addbookMark(handdleData)
                    axios.put(process.env.url_backend + `/comic/follow/${data.id}`, { "follow": Number(numberBookMark) + 1 })
                }
            } else {
                setNumberBookMark(numberBookMark + 1)
                addbookMark(handdleData)
                axios.put(process.env.url_backend + `/comic/follow/${data.id}`, { "follow": Number(numberBookMark) + 1 })
            }
        } catch (error) {
            console.log(error);
            localStorage.removeItem("bookMark")
            setNumberBookMark(numberBookMark - 1)
        }
    }
    useEffect(() => {
        if (typeof window !== "undefined") {
            try {
                const exitFl = window?.localStorage?.getItem('bookMark')
                if (exitFl) {
                    const haddle = JSON.parse(exitFl)
                    const exit = haddle.filter((item: any) => item.id == data.id)
                    if (exit.length > 0) {
                        setExitBookMark(true)
                    }
                }
            } catch (error) {
                console.log(error);
            }
        }
    }, [])
    return (
        <div onClick={() => { handleBookMark() }} className='w-1/2 px-15 hover:text-purple cursor-pointer '>
            <div className='flex justify-center my-5 '>
                <FaBookmark size={25} />
            </div>
            <div className='text-center'>
                {
                    exitBookMark ? "Remove bookmark" : "Add bookmark"
                }  ({numberBookMark > 1 ? `${numberBookMark} Users` : `${numberBookMark} User`})
            </div>
        </div>
    )
}

export default ButtonBookMark