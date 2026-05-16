"use client"
import React, { useContext, useEffect, useState } from 'react'
import SiderAdmin from '../../components/admin/SiderAdmin'
// import ErrorAdmin from '../../components/admin/ErrorAdmin'
// import ComicAdmin from '../../components/admin/ComicAdmin'
// import ManageChapterAdmin from '../../components/admin/ManageChapterAdmin'
import CategoryAdmin from '../../components/admin/CategoryAdmin'
import { useRouter } from 'next/navigation'
import { AdminConText } from '@/context/adminContext'
import SideBar from '../../components/admin/SideBar'
import { nameSite } from "@/constant/shareItem"



const page = () => {
    const [tab, setTab] = useState("SLIDE")
    const { admin, axiosJwt } = useContext(AdminConText)
    const router = useRouter()
    useEffect(() => {
        const exitAdmin = JSON.parse(localStorage?.getItem("admin"))
        if (!exitAdmin) {
            return router.push("/kim-login")
        }
    }, [admin])
    const menuSideBar = [
        {
            name: "SLIDE",
            component: (<SiderAdmin admin={admin} axiosJwt={axiosJwt} />)
        },
        // {
        //     name: "BÁO LỖI",
        //     component: (<ErrorAdmin admin={admin} axiosJwt={axiosJwt} />)
        // },
        {
            name: "CATEGORY",
            component: (<CategoryAdmin admin={admin} axiosJwt={axiosJwt} />)
        },
        // {
        //     name: "MANAGER CHAPTER",
        //     component: (<ManageChapterAdmin admin={admin} axiosJwt={axiosJwt} />)
        // },
        // {
        //     name: "UPLOAD COMIC",
        //     component: (<ComicAdmin admin={admin} axiosJwt={axiosJwt} />)
        // },
    ]
    if (admin) {
        return (
            <div className='text-white lg:container py-10 '>
                <div className="flex">
                    <SideBar tab={tab} setTab={setTab} menuSideBar={menuSideBar} />
                    <main className='flex-1'>
                        {menuSideBar.map((item, index) => {
                            if (item.name == tab) {
                                return (
                                    <div key={index}>
                                        {item.component}
                                    </div>
                                )
                            }
                        })}
                    </main>
                </div>
            </div>
        )
    }

}

export default page