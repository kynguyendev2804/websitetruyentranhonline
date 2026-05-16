"use client"
import { FaAngleUp } from "react-icons/fa";

const ScrollTop = () => {
    return (
        <div className=' fixed px-6 py-6 rounded-full bg-purple bottom-[45px] right-[25px] z-20 '>
            <FaAngleUp onClick={() => { window?.scrollTo({ top: 0, behavior: "smooth" }) }} size={18} />
        </div>
    )
}

export default ScrollTop