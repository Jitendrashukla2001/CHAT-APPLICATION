import React,{useState} from 'react'
import {BiSearchAlt2, BiSolidSearchAlt2 } from "react-icons/bi";
import { useDispatch } from 'react-redux';
import OtherUsers from './OtherUsers';
import OtherUser from './OtherUser';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
function SideBar() {
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const [search,setSearch]=useState("");
    const searchSubmitHandler=(e)=>{
        e.preventDefault();
        
    }

    const logoutHandler=async (e)=>{
      e.preventDefault();
      try {
        const res=await axios.get('http://localhost:3000/api/v1/user/logout');
        if(res.data.success)
        {
            toast(res.data.message);
            navigate('/login');
        }
      } catch (error) {
        toast.error(error.res.data.message)
        console.log(error)
      }

    }
  return (
    <div className='border-r border-slate-500 p-4 flex flex-col'>
            <form onSubmit={searchSubmitHandler} action="" className='flex items-center gap-2'>
                <input
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                    className='input input-bordered rounded-md' type="text"
                    placeholder='Search...'
                />
                <button type='submit' className='btn bg-zinc-700 text-white'>
                    <BiSolidSearchAlt2 className='w-6 h-6 outline-none'/>
                </button>
            </form>
            <div className="divider px-3"></div> 
            <OtherUser/>
            <div className='mt-2'>
                <button onClick={logoutHandler} className='btn btn-sm'>Logout</button>
            </div>
        </div>
  )
}

export default SideBar
