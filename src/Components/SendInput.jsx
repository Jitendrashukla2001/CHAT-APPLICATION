import React from 'react'
import { IoSendSharp } from "react-icons/io5";

function SendInput() {
  return (
    <form action="" className='px-4 my-3'>
        <div className='w-full relative'>
        <input type="text" className="border text-sm rounded-lg block w-full p-3 border-zinc-500 bg-gray-600 text-white" placeholder='Send a message...' />
        <button className='absolute flex items-center inset-y-0 end-0 pr-4'><IoSendSharp /></button>
        </div>
    </form>
  )
}

export default SendInput
