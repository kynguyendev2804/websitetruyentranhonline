"use client"
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import Image from 'next/image'
import React, { useState } from 'react'

const SiderAdmin = ({ admin, axiosJwt }) => {

    const [valueSearch, setValueSearch] = useState("")
    const [dataSearch, setDataSearch] = useState(null)

    const getData = async () => {
        try {
            const res = await axios.get(process.env.url_backend_axios + '/slider')
            return res.data.data
        } catch (error) {
            console.log(error);
        }
    }
    const { data, isLoading } = useQuery({
        queryKey: ['dataSlider'],
        queryFn: () => getData(),
        staleTime: 60 * 1000,
    })

    const { mutateAsync, isPending } = useMutation({
        mutationFn: () => axios.get(process.env.url_backend_axios + `/comic/fillter?q=${valueSearch}`)
    })
    const searchComic = async () => {
        try {
            mutateAsync().then(res => {
                setDataSearch(res.data.data)
            })
        } catch (error) {
            console.log(error);
        }
    }
    const queryClient = useQueryClient()
    const postSlider = async (id) => {
        try {
            await axiosJwt.post(process.env.url_backend_axios + `/slider/create/${id}`, {}, {
                headers: { token: admin.token }
            })
            queryClient.invalidateQueries({ queryKey: ['dataSlider'] })
            alert('postSlider success!!')
        } catch (error) {
            alert('postSlider thất bại')
            console.log(error);
        }
    }
    const deleteslider = async (id) => {
        try {
            await axiosJwt.delete(process.env.url_backend_axios + `/slider/delete/${id}`, {}, {
                headers: { token: admin.token }
            })
            queryClient.invalidateQueries({ queryKey: ['dataSlider'] })
            alert('deleteslider success!!')
        } catch (error) {
            console.log(error);
            alert('deleteslider thất bại')
        }
    }
    return (
        <div className='text-14 bg-gray-50 min-h-screen pb-40 ' >
            <h2 className='text-20 text-center  font-bold py-[30px] bg-slate-500 text-white  '>QUẢN LÝ SLIDE</h2>
            <div className='flex justify-center mt-20'>
                <form className='p-20 rounded-10 shadow-cart text-center bg-white' action={searchComic}>
                    <h2 className='font-bold'>THÊM SLIDE {data && data.length} </h2>
                    <div className="relative mt-20 ">
                        <input type="search" onChange={(e) => { setValueSearch(e.target.value) }} className="block w-[400px] p-20 outline-none text-gray-900 border border-gray-300 rounded-10 bg-gray-50  focus:border-blue-500" placeholder="Search Comic..." required />
                        <button type="submit" className="text-white absolute right-[10px] bottom-[12px]  bg-blue-700 hover:bg-blue-800   font-medium rounded-lg text-sm px-10 py-8 ">Search</button>
                    </div>
                    <ul className='p-10'>
                        {
                            dataSearch &&
                            dataSearch.map((item, index) => {
                                return (
                                    <li className='border-b py-10 border-blue-backGround flex items-center justify-between ' key={index}>
                                        <Image className='rounded-5 mr-5' width={50} height={50} alt={item.name} src={item.img} />
                                        <p className='font-medium text-black '>{item.name}</p>
                                        <button onClick={() => { postSlider(item.id) }} className='px-10 py-5 bg-blue-bold outline-none text-white rounded-10  '>ADD</button>
                                    </li>
                                )
                            })
                        }
                    </ul>
                </form>
            </div>


            {
                !isLoading && data && data.length != 0 ?
                    <div className="relative px-[100px] mt-25   sm:rounded-lg  ">
                        <table className="w-full shadow-md text-[14px] text-left  text-gray-500 ">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                                <tr>
                                    <th scope="col" className="px-20 py-15">
                                        Comic name
                                    </th>
                                    <th scope="col" className="px-20 py-15">
                                        Image
                                    </th>
                                    <th scope="col" className="px-20 py-15">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {data && data.map((item, index) => {
                                    return (
                                        <tr key={index} className="odd:bg-white  even:bg-gray-50  border-b ">
                                            <th scope="row" className="px-20 py-15 font-medium text-gray-900 whitespace-nowrap ">
                                                {item.story.name}
                                            </th>
                                            <td className="px-20 py-15">
                                                <Image src={item.story.img} alt={item.story.name} width={50} height={50} />
                                            </td>
                                            <td className="px-20 py-15">
                                                <button onDoubleClick={() => { deleteslider(item.story.id) }} className="font-bold text-red-500 hover:underline">XÓA</button>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>

                    :
                    <h2 className='text-center my-20 '>Hiện không có slide Nào</h2>
            }

        </div>

    )
}

export default SiderAdmin