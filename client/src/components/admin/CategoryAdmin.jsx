import { useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

const CategoryAdmin = ({ admin, axiosJwt }) => {
    const getData = async () => {
        try {
            const res = await axios.get(process.env.url_backend_axios + '/category')
            return res.data.data
        } catch (error) {
            console.log(error);
        }
    }
    const { data, isLoading } = useQuery({
        queryKey: ['dataCategory'],
        queryFn: () => getData(),
        staleTime: 60 * 1000,
    })
    const queryClient = useQueryClient()

    const updateHot = async (id) => {
        try {
            const res = await axiosJwt.put(process.env.url_backend_axios + `/category/update/${id}`, { hot: "true" }, {
                headers: { token: admin.token }
            })
            queryClient.invalidateQueries({ queryKey: ['dataCategory'] })
        } catch (error) {
            console.log(error);
            alert('deleteError thất bại')
        }
    }
    const deleteHot = async (id) => {
        try {
            const res = await axiosJwt.put(process.env.url_backend_axios + `/category/update/${id}`, { hot: null }, {
                headers: { token: admin.token }
            })
            queryClient.invalidateQueries({ queryKey: ['dataCategory'] })
        } catch (error) {
            console.log(error);
            alert('deleteError thất bại')
        }
    }

    return (
        <div className='text-14 bg-gray-50 min-h-screen pb-40 ' >
            <h2 className='text-20 text-center  font-bold py-[30px] bg-slate-500 text-white  '>QUẢN LÝ CATEGORY</h2>
            {
                !isLoading && data && data.length != 0 ?
                    <div className="relative px-[100px] mt-25   sm:rounded-lg">
                        <table className="w-full shadow-md text-[14px] text-left  text-gray-500 ">
                            <thead className="text-xs text-gray-700 uppercase bg-gray-50 ">
                                <tr>
                                    <th scope="col" className="px-20 py-15">
                                        Name
                                    </th>
                                    <th scope="col" className="px-20 py-15">
                                        Hot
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
                                                {item.name}
                                            </th>
                                            <td className="px-20 py-15">
                                                {item.hot ?
                                                    <button onDoubleClick={() => { deleteHot(item.id) }} className='px-7 py-5 rounded-5 bg-blue-bold text-white  '>
                                                        {item.hot}
                                                    </button>
                                                    :
                                                    <button onClick={() => { updateHot(item.id) }} className='px-7 py-5 rounded-5 bg-amber-300 text-black '>
                                                        Add
                                                    </button>
                                                }
                                            </td>
                                            <td className="px-20 py-15">
                                                <button onDoubleClick={() => { deleteHot(item.id) }} className="font-bold text-red-500 hover:underline">XÓA</button>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                    :
                    <h2 className='text-center my-20 '>Hiện không có Error Nào</h2>
            }

        </div>
    )
}

export default CategoryAdmin