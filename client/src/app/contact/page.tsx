import Title from "@/components/share/Title"
import { nameSite } from "@/constant/shareItem"
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: `Contact - ${nameSite}`,
        description: `welcome to ${nameSite}`,
    }
}
const page = () => {
    return (
        <div className="lg:flex lg:container lg:pt-[50px] pb-[70px]">
            <div className='mb-[70px]  w-full '>
                <div className=' '>
                    <Title title={"Contact"} />
                    <div className=' bg-dark2 text-center py-[100px] text-[24px] px-20 '>
                        If there is anything you want to discuss with us, please email us at:
                        kydtrai11@gmail.com
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page