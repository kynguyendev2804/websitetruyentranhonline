import React from 'react'

const Title = ({ title, homePage }: { title: string, homePage?: boolean }) => {
    return (
        <div className='py-8 bg-bg_linear flex px-15 '>
            {
                homePage ?
                    <h1 className=' text-15 leading-[20px] relative font-[600]'>
                        {title}
                    </h1>
                    :
                    <h2 className=' text-15 leading-[20px] relative font-[600]'>
                        {title}
                    </h2>
            }

        </div>
    )
}

export default Title