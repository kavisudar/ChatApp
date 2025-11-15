import React, { useState } from 'react';
import { IoSendSharp } from "react-icons/io5";
import Chatbox from '@/app/Chatbox/Page';

function Page(props) {

    const userName = props.name;   
    const pro = userName.charAt(0).toUpperCase();

    const [value, setValue] = useState("");

    // ⬇️ MOST IMPORTANT FIX: separate chat for each user
    const [chatHistory, setChatHistory] = useState({});

    // messages for current user only
    const messages = chatHistory[userName] || [];

    const handleSend = () => {
        if (!value.trim()) return;

        // store message ONLY for selected user
        setChatHistory(prev => ({
            ...prev,
            [userName]: [...(prev[userName] || []), value]
        }));

        setValue("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") handleSend();
    };

    return (
        <div className='relative -top-180 left-110'>

            {/* Header */}
            <div className='relative -top-14 right-7 bg-cyan-300 w-full'>
                <div className='relative left-3 top-4 w-13 h-13 rounded-4xl bg-black text-red-800 text-2xl'>
                    <h1 className='relative -bottom-3 -right-4'>{pro}</h1>
                </div>

                <h1 className='relative -top-6 left-20 text-3xl'>{userName}</h1>
            </div>

            {/* Chat area */}
            <div className='relative -left-7 -top-15 bg-amber-200 w-full h-[630px] overflow-y-scroll p-4'>

                {/* SHOW ONLY MESSAGES OF THIS USER */}
                {messages.map((msg, index) => (
                    <Chatbox key={index} name={userName} message={msg} />
                ))}

                {/* Input */}
                <input
                    type='text'
                    placeholder='Type a Message...'
                    className='text-white text-2xl bg-emerald-600 absolute bottom-3 left-5 w-[1040px] h-12 rounded-3xl'
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />

                <IoSendSharp
                    className='absolute bottom-5 left-[1000px] text-3xl hover:cursor-pointer'
                    onClick={handleSend}
                />
            </div>
        </div>
    );
}

export default Page;
