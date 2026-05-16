"use client"

import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { createContext, useEffect, useState } from "react";

export const AdminConText = createContext({});

export function AdminContextProvider({ children }) {
    const [admin, setAdmin] = useState(null)

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("admin"))
        const token = JSON.parse(localStorage.getItem("token"))
        if (data && token) {
            let date = new Date()
            const decodedToken = jwtDecode(token)
            if (decodedToken.exp < date.getTime() / 1000) {
                // localStorage.clear("admin")
                // localStorage.clear("token")
                setAdmin({
                    data: data,
                    token: token
                })
            } else {
                setAdmin({
                    data: data,
                    token: token
                })
            }
        }
    }, [])
    const loginAdmin = (data) => {
        localStorage.setItem("admin", JSON.stringify(data.data))
        localStorage.setItem("token", JSON.stringify(data.token))
        setAdmin(data)
    }
    const logoutAdmin = () => {
        localStorage.removeItem("admin")
        localStorage.removeItem("token")
        setAdmin(null)
    }

    let axiosJwt = axios.create()
    axiosJwt.interceptors.request.use(
        async (config) => {
            let date = new Date()
            const decodedToken = jwtDecode(admin.token)
            if (decodedToken.exp < date.getTime() / 1000) {
                const data = await axios.post(process.env.url_backend_axios + "/admin/refresh", {}, { withCredentials: true })
                config.headers["token"] = data.data
            }
            return config
        }, (err) => { return console.log(err); }
    )

    return (
        <AdminConText.Provider value={{ admin, loginAdmin, logoutAdmin, setAdmin, axiosJwt }}>
            {children}
        </AdminConText.Provider>
    );
}