"use client"
import React, { createContext, useContext, useEffect, useState } from 'react';

export const HistoryContext = createContext({});

export const HistoryContextProvider = ({ children }: { children: any }) => {
    const [history, setHistory] = useState([]);
    useEffect(() => {
        const stored = localStorage.getItem('history');
        if (stored) {
            setHistory(JSON.parse(stored));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('history', JSON.stringify(history));
    }, [history]);

    const addHistory = (data: any) => {
        const exit = JSON.parse(localStorage.getItem('history'))
        const filtered = exit.filter(
            (item: any) => !(item.id === data.id)
        );
        const updated = [data, ...filtered].slice(0, 40);
        localStorage.setItem('history', JSON.stringify(updated));
        setHistory(updated);
    };

    return (
        <HistoryContext.Provider value={{ history, addHistory }}>
            {children}
        </HistoryContext.Provider>
    );
};

export const useReadingHistory = () => useContext(HistoryContext);