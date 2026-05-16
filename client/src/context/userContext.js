"use client"

import { createContext, useEffect, useState } from "react";

export const UserConText = createContext({});

export function UserContextProvider({ children }) {

    const [user, setUser] = useState(null)
    useEffect(() => {
        const data = JSON.parse(localStorage.getItem("user"))
        if (data) {
            setUser(data)
        }
    }, [])
    const login = (data) => {
        localStorage.setItem("user", JSON.stringify(data))
        setUser(data)
    }
    const logout = () => {
        localStorage.removeItem("user")
        setUser(null)
    }
    return (
        <UserConText.Provider value={{ user, login, logout, setUser }}>
            {children}
        </UserConText.Provider>
    );
}