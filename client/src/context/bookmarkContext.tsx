"use client"

import { comicLastestUpdateInterface } from "@/app/interface";
import { createContext, useEffect, useState } from "react";
export const BookMarkContext = createContext({});

export function BookMarkContextProvider({ children }: { children: any }) {
    const ls = typeof window !== "undefined" ? window.localStorage : null;
    const [bookMark, setBookMark] = useState<comicLastestUpdateInterface[]>([]);
    // ..........
    useEffect(() => {
        if (bookMark?.length > 0) {
            ls?.setItem('bookMark', JSON.stringify(bookMark));
        }
    }, [bookMark]);

    useEffect(() => {
        if (ls && ls.getItem('bookMark')) {
            setBookMark(JSON.parse(ls.getItem('bookMark')));
        }
    }, []);


    function addbookMark(data: any) {
        if (bookMark.length > 39) {
            let arrayHis = bookMark
            arrayHis.pop()
            setBookMark(arrayHis)
        }
        setBookMark(prev => [data, ...prev]);

    }

    function deleteBookMark(id: any) {
        const newData = bookMark.filter((item) => item.id != id)
        if (newData.length > 0) {
            setBookMark(newData);
        } else {
            setBookMark([])
            localStorage.removeItem("bookMark")
        }
    }
    return (
        <BookMarkContext.Provider value={{ bookMark, setBookMark, addbookMark, deleteBookMark }}>
            {children}
        </BookMarkContext.Provider>
    );
}