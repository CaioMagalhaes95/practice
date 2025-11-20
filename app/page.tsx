'use client'

import { useState } from "react";

export default function Home() {

  const [teste, setTeste] = useState(0);


  return (
    <div className="p-9 bg-gray-900 flex grid justify-items-center text-white">
      <h1>Welcome to My App</h1>

      <button  className='my-2 p-2 bg-green-500 text-white flex flex-col items-center justify-center border rounded' onClick={() => setTeste(teste + 1)}>Somar</button>
      <button className='my-2 p-2 bg-red-500 text-white flex flex-col items-center justify-center border rounded' onClick={() => setTeste(teste - 1)}>Apagar</button>
      {teste}
    </div>
  );
}
