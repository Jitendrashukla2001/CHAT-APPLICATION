import axios from 'axios'
import React, { useEffect } from 'react'
import {useDispatch} from 'react-redux';
import { getOtherUsers } from '../../redux/userSlice';
function useGetOtherUsers() {
  const dispatch=useDispatch();
  useEffect(()=>{
    const fetchOtherUsers=async ()=>{
       try {
        const res=await axios.get('http://localhost:3000/api/v1/user/');
        dispatch(getOtherUsers(res?.data));
        console.log(res)
       } catch (error) {
        console.log(error)
       }
    }
    fetchOtherUsers();
  },[]) 
}

export default useGetOtherUsers
