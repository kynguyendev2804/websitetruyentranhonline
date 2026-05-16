import CardStar from '@/components/share/CardStar';
import Title from '@/components/share/Title'
import React from 'react'
const Recomment = () => {
    return (
        <div className='mb-20'>
            <Title title={"Recommendation"} />
            <div className='bg-dark2 flex flex-wrap p-10 '>
                {
                    Array.from({ length: 5 }, (_, index) => (
                        <div key={index} className='w-1/3 md:w-1/5  '>
                            <CardStar />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Recomment