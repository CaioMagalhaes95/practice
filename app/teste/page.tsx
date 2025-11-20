'use client'

import { useState } from "react";
import { toast } from "react-hot-toast";

export default function Teste(){
    const [nome, setNome] = useState('');


    return (
        <div className="p-9 bg-gray-900 flex grid justify-items-center text-white">
            <h1>Teste Page</h1>
            <input
            className="p-2 rounded-md bg-white text-black mb-4"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />
           
           <button className="p-2 bg-blue-500 rounded-md hover:bg-blue-700 transition-colors" onClick={() => alert(`Olá, ${nome}!`)}>
            Enviar
           </button>
        </div>
    )
}