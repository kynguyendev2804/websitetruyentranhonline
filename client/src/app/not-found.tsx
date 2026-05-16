import Image from 'next/image'
import Link from 'next/link'

export default function NotFound() {
    return (
        <div className='px-15 text-center '>
            <h2 className='text-[130px] font-bold flex justify-center mt-[100px] mb-10 leading-[1]  '>
                4
                0
                4
            </h2>
            <p className=' text-20 font-bold '>
                Page Not found
            </p>
            <div className='mt-[30px] '>
                <Link className='px-[30px]  py-15  text-purple underline rounded-20 text-[18px] tracking-[2px] mt-15 ' href="/">Return Home</Link>
            </div>
        </div>
    )
}