import { useMutation, useQuery } from '@tanstack/react-query'
import axios from 'axios'
import Image from 'next/image'
import React, { useState } from 'react'
import CateAdmin from './shareAdmin/CateAdmin'

const ComicAdmin = ({ admin, axiosJwt }) => {
    const initForm = {
        name: '',
        img: '',
        des: ''
    }
    const [formData, setFormData] = useState(initForm)
    const [valueSearch, setValueSearch] = useState("")
    const [dataSearch, setDataSearch] = useState(null)
    const [formCate, setFormCate] = useState([])
    const [dataCate, setDataCate] = useState([])
    const { mutateAsync } = useMutation({
        mutationFn: () => axios.get(process.env.url_backend_axios + `/story/fillter/?q=${valueSearch}`)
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
    const getAllCate = async () => {
        try {
            const res = await axios.get(process.env.url_backend_axios + '/category')
            return res.data.data
        } catch (error) {
            console.log(error);
        }
    }
    const caterogy = useQuery({
        queryKey: ['dataCategory'],
        queryFn: () => getAllCate(),
        staleTime: 60 * 1000,
    })
    const getDataCocmic = async (id) => {
        try {
            const res = await axios.get(process.env.url_backend_axios + `/story/${id}`)
            setFormData({ name: res.data.data.name, img: res.data.data.img, des: res.data.data.des })
            setDataCate(res.data.data.categories)

        } catch (error) {
            console.log(error);
            alert('deleteError thất bại')
        }
    }
    const deleteStory = async (id) => {
        try {
            queryClient.invalidateQueries({ queryKey: ['dataError'] })
        } catch (error) {
            console.log(error);
            alert('deleteError thất bại')
        }
    }
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }

    return (
        <div className='text-14 bg-gray-50 min-h-screen' >
            <h2 className='text-20 text-center  font-bold py-[30px] bg-slate-500 text-white  '>UPLOAD COMIC</h2>
            <div className='flex justify-center mt-20'>
                <form className='p-20 rounded-10 shadow-cart text-center bg-white' action={searchComic}>
                    <div className="relative mt-20 ">
                        <input type="search" onChange={(e) => { setValueSearch(e.target.value) }} className="block w-[400px] p-20 outline-none text-gray-900 border border-gray-300 rounded-10 bg-gray-50  focus:border-blue-500" placeholder="Search Comic..." required />
                        <button type="submit" className="text-white absolute right-[10px] bottom-[12px]  bg-blue-700 hover:bg-blue-800   font-medium rounded-lg text-sm px-10 py-8 ">Search</button>
                    </div>
                    <ul className='p-10'>
                        {
                            dataSearch &&
                            dataSearch.map((item, index) => {
                                return (
                                    <li className='border-b py-10 border-blue-backGround flex items-center  ' key={index}>
                                        <Image className='rounded-5 mr-20' width={50} height={50} alt={item.name} src={item.img} />
                                        <div className='flex-col '>
                                            <p className='font-bold mb-10 '>{item.name}</p>
                                            <div>
                                                <button onClick={() => { getDataCocmic(item.id) }} className='mr-20 px-10 py-5 bg-hoverChapter outline-none text-white rounded-10  '>update</button>
                                                <button onDoubleClick={() => { deleteStory(item.id) }} className='px-10 py-5 bg-red-500 outline-none text-white rounded-10  '>delete</button>
                                            </div>
                                        </div>
                                    </li>
                                )
                            })
                        }
                    </ul>
                </form>
            </div>

            <form className="p-20 mt-25 md:max-w-[600px] md:mx-auto border border-[#e1e1e1] mb-25 " >
                <div className="px-10 ">
                    <div className="mb-20 ">
                        <label className="my-10  font-bold text-black ">Name </label>
                        <input value={formData.name} onChange={(e) => { handleChange(e) }} minLength={6} required type="text" name="name" className="px-10 py-4 mb-10 border border-[#c5d9f1] w-full leading-[1.5] min-h-[36px] my-10 outline-blue-bold " placeholder="Nhập tài khoản" />
                    </div>
                    <div className="mb-20 ">
                        <label className="my-10  font-bold text-black ">Image</label>
                        <input value={formData.img} onChange={(e) => { handleChange(e) }} required type="text" name="password" className="px-10 py-4 text-wrap mb-10 border border-[#c5d9f1] w-full leading-[1.5] min-h-[36px] my-10 outline-blue-bold " placeholder="Nhập mật khẩu" />
                    </div>
                    <div className="mb-20 ">
                        <label className="my-10  font-bold text-black ">DES</label>
                        <textarea value={formData.des} onChange={(e) => { handleChange(e) }} required type="text" name="des" className="px-10 py-4 min-h-[100px] mb-10 border border-[#c5d9f1] w-full leading-[1.5]  my-10 outline-blue-bold " placeholder="Nhập mật khẩu" />
                    </div>
                    <div className='mb-20'>
                        <label className="my-10  font-bold text-black uppercase  ">Thể Loại</label>
                        <ul className='flex flex-wrap  px-10 py-10 mb-10 border border-[#c5d9f1] w-full leading-[1.5] min-h-[36px] my-10 outline-blue-bold '>
                            {dataCate.map((item, index) => {
                                return (
                                    <li className='rounded-5 text-white px-5 bg-slate-600 mr-5 mb-5 ' key={index} >{item.name} </li>
                                )
                            })}
                        </ul>
                        <CateAdmin dataCate={caterogy.data} cateSelect={dataCate} setFormCate={setFormCate} />
                    </div>
                </div>
                <div className="px-10 text-right my-20 flex items-center justify-between ">
                    <div className="flex flex-1 justify-center items-center">

                    </div>
                    <button type="submit" className="px-20 py-10 bg-hoverChapter rounded-[12px] text-white uppercase tracking-[1px]  font-[500] ">  Đăng Nhập</button>
                </div>
                <div className="text-center my-25">
                    <a href="/dang-ky" className="text-blue-text hover:hoverText "> Bạn chưa có tài khoản? Đăng ký ngay. </a>
                </div>
            </form>

        </div>
    )
}

export default ComicAdmin