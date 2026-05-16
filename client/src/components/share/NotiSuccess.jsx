import { FaCheckCircle } from "react-icons/fa";

const NotiSuccess = ({ data }) => {
    return (
        <div className=" flex items-center mb-10 font-[500] px-15 py-10 rounded-r-20  border-l-3 border-t-3 border-[#28a745] text-[#28a745] bg-[rgba(91,255,79,0.1)]  ">
            <FaCheckCircle size={20} className="mr-5" />
            {data}
        </div>
    )
}

export default NotiSuccess