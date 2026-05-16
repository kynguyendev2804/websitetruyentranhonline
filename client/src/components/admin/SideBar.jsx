"use client"
import { AdminConText } from '@/context/adminContext'
import { useRouter } from 'next/navigation'
import React, { useContext } from 'react'

const SideBar = ({ setTab, tab, menuSideBar }) => {

    const { logoutAdmin } = useContext(AdminConText)
    const router = useRouter()
    const logOut = () => {
        logoutAdmin()
        router.push("/kim-login")
    }
    return (
        <div className='bg-black text-[#637381] p-20 pt-[40px]  min-h-screen text-[18px] font-bold '>
            <a href='/' className='py-20 cursor-pointer' >TRANG CHỦ</a>
            <ul className='py-20  '>
                {
                    menuSideBar.map((item, index) => {
                        return (
                            <li onClick={() => { setTab(item.name) }} className={`${tab == item.name && "text-white"} py-20 cursor-pointer`} key={index}>{item.name}</li>
                        )
                    })
                }
                <li onClick={() => { logOut() }} className='py-20 cursor-pointer'>
                    Đăng Xuất
                </li>
            </ul>
        </div>
    )
}

export default SideBar