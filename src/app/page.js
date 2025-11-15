"use client";
import React from 'react';
import { useState } from 'react';
import Image from 'next/image';
import Welcome from '@/app/Welcome/page'
import Chat from '@/app/Chat/page';


export default function Home() {
  const contacts = ["Kavisudar", "Nandha", "Muthu", "Priya"];
  const [selectedUser, setSelectedUser] =useState(null);
  return (
    <>
    <div className="relative">
    <div className='sticky top-0 bg-white flex items-center border-b-2 border-gray-300 z-10'>
      <h1 className="text-3xl p-3 monospace">Messenger</h1>
      <Image src="/dots.png" alt="line" className='absolute left-95' height={20} width={20} id='menu'></Image>
      <div className='relative'>
      </div>
    </div>

{/* Parent container */}
<div className="flex w-full mt-0.5 h-screen bg-blue-100" id=''>

  {/* === LEFT SECTION === */}
  <div className=" w-18 bg-green-300 flex flex-col items-center p-4">
    {/* K Icon */}
    <div className="cursor-pointer bg-gray-700 w-12 h-12 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-6">
      K
    </div>
  </div>

  {/* === RIGHT SECTION === */}
  <div className=" bg-amber-500 p-6 flex flex-col border-l-2 border-r-2 border-red-500">
    {/* Search Box */}
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search"
        className="w-2xs bg-gray-100 border border-gray-300 rounded-lg p-2.5 focus:ring-blue-500 focus:border-blue-500"
      />
    </div>
    {/* Contacts List */}
    <ul className="flex-1 overflow-y-auto space-y-4 w-3xs">
  {contacts.map((name, index) => (
    <li
      key={index}
      onClick={() => setSelectedUser(name)} //  When clicked, set selected
      className={`p-3 rounded-lg cursor-pointer transition duration-200 ${
        selectedUser === name
          ? "bg-blue-500 text-white" // Highlight selected user
          : "bg-gray-300 hover:bg-gray-400"
      }`}
    >
      {name}
    </li>
  ))}
</ul>
  </div>
  </div>
  {!selectedUser ?( <Welcome/>):(<Chat name={selectedUser}></Chat>)
 
  }
  </div>
    </>
  );
}
