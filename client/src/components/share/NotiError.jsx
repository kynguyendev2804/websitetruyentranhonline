import { MdErrorOutline } from "react-icons/md";

const NotiError = ({ data }) => {
    return (
        <div className=" flex items-center mb-10 font-[500] px-15 py-10 rounded-r-20  border-l-3 border-t-3 border-[#ff4f55] text-[#ff030b] bg-[rgba(255,79,85,.1)]  ">
            <MdErrorOutline size={20} className="mr-5" />
            {data}
        </div>
    )
}

export default NotiError