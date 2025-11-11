"use client";
import React from 'react';
import Image from 'next/image';
export default function Home() {
  return (
    <>
    <div>
      <h1 className="text-3xl p-3 monospace">Messenger</h1>
      <div className='relative'>
      <Image src="/dots.png" alt="line" className='absolute ml-96 bottom-4'height={20} width={20} id='menu'></Image>
      </div>
    </div>

{/* Parent container */}
<div className="flex w-full h-screen bg-blue-100">

  {/* === LEFT SECTION === */}
  <div className=" w-18 bg-green-300 flex flex-col items-center p-4">
    {/* K Icon */}
    <div className="bg-gray-700 w-12 h-12 rounded-full flex items-center justify-center text-white text-2xl mb-6">
      K
    </div>
  </div>

  {/* === RIGHT SECTION === */}
  <div className="flex-1 bg-amber-500 p-6 flex flex-col border-l-2 border-r-2 border-red-500">
    {/* Search Box */}
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search"
        className="w-2xs bg-gray-100 border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
    {/* Contacts List */}
    <div className="flex-1 overflow-y-auto space-y-4 w-3xs">
      <div className="p-3 bg-gray-300 rounded-lg">Contact 1</div>
      <div className="p-3 bg-gray-300 rounded-lg">Contact 2</div>
      <div className="p-3 bg-gray-300 rounded-lg">Contact 3</div>
      <div className="p-3 bg-gray-300 rounded-lg">Contact 4</div>
    </div>
  </div>
  <div className='w-6xl'>
    <h1>Hello World</h1>
  </div>
</div>
    </>
  );
}
