"use client"
import { detailComicInterFace } from "@/app/interface";
import axios from "axios";
import { useState } from "react";
import { FaStarHalfAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";

const RatingStar = ({ data }: { data: detailComicInterFace }) => {
    const [like, setLike] = useState(data?.like)
    const [hover, setHover] = useState(false)
    const liked = data?.like + 1
    const likeStory = async (index: number) => {
        try {
            if (like == liked) {
                return
            }
            setLike(like + 1)
            const res = await axios.put(`${process.env.url_backend_axios}/comic/avgLike/${data.id}`, { like: index })
            console.log(res);
        } catch (error) {
            console.log(error);
        }
    }

    const handleHover = (index: number) => {
        setHover(true);
        [...Array(5)].map((_, id) => {
            const star = document.getElementById("star-" + (id + 1))
            if (id + 1 > index) {
                star.classList.add("text-black")
                // star.classList.remove("hover-blur2")
            } else {
                // star.classList.add("hover-blur2")
                star.classList.remove("text-black")
            }
        })
    }
    const handleMouseOut = () => {
        setHover(false);
        [...Array(5)].map((_, id) => {
            const star = document.getElementById("star-" + (id + 1))
            star.classList.remove("text-black")
            // star.classList.remove("hover-blur2")
        })
    }
    return (
        <div className='flex'>
            {
                // Array.from({ length: 5 }, (_, index) => {
                //     const avg: any = Number(data.avgLike) / 2
                //     return (
                //         <div key={index} className={` text-[#ffc700]`}
                //             onMouseLeave={() => handleMouseOut()}
                //             onMouseEnter={() => handleHover(index + 1)}
                //             onClick={() => likeStory(index + 1)}
                //             id={"star-" + (index + 1)} >
                //             {
                //                 index < Math.floor(avg) ?
                //                     <FaStar key={index} size={24} className='active:hover:scale-[1.5] duration-300 ' />
                //                     :
                //                     avg % 1 >= 0.5 &&
                //                     < FaStarHalfAlt size={24} className='active:hover:scale-[1.5] duration-300 ' />
                //             }
                //         </div>
                //     )
                // })
                Array.from({ length: 5 }, (_, index) => {
                    const avg = Number(data?.avgLike) / 2;
                    return (
                        <div key={index}
                            className={` text-[#ffc700]`}
                            onMouseLeave={() => handleMouseOut()}
                            onMouseEnter={() => handleHover(index + 1)}
                            onClick={() => likeStory(index + 1)}
                            id={"star-" + (index + 1)} >
                            {
                                hover ?
                                    <FaStar key={index} size={24} className='active:hover:scale-[1.5] duration-300 ' />
                                    :
                                    index < Math.floor(avg) ? (
                                        <FaStar key={index} size={24} className='active:hover:scale-[1.5] duration-300 ' />
                                    ) : avg % 1 >= 0.5 && index === Math.floor(avg) ? (
                                        < FaStarHalfAlt size={24} className='active:hover:scale-[1.5] duration-300 ' />
                                    ) : < FaRegStar size={24} className='active:hover:scale-[1.5] duration-300 ' />
                            }
                        </div>
                    );
                })
            }
        </div>
    )
}

export default RatingStar