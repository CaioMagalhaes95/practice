'use client'
import { useEffect, useState } from "react";

export default function Data(){
    const [data, setData] = useState<any[]>([]);

    useEffect(() => {
        fetch('https://hp-api.onrender.com/api/characters')
        .then((res) => res.json())
        .then((data) => setData(data))
        .catch((err) => console.error(err));
    }, [])

    const coluna = Object.keys(data[0] || {});
    

    return (
        <div>
            <table className="w-full border-collapse border border-gray-700">
                <thead>
                    {coluna.map((col) => (
                        <th key={col} className="p-4 text-left border-b border-gray-700">{col}</th>
                       
                    
                    ))}
                </thead>
                <tbody>
            {data.map((item: any, index: number) => (
                <tr key={index}>
                    {coluna.map((col) => (
                        <td key={col} className="p-4 border-b border-gray-700">{String(item[col])}</td>
                    ))}
                    
                </tr>
            ))}
            </tbody>
             </table>
        </div>
    )
}