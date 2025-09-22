import React from 'react'
import OtherUsers from './OtherUsers'
import useGetOtherUsers from './hooks/useGetOtherUsers'
import { useSelector } from 'react-redux';

function OtherUser() {
    useGetOtherUsers();
    const {otherUsers}=useSelector(store=>store.user)
    if(!otherUsers) return; //early return in react


  return (
    <div className='overflow-auto'>
        {
            otherUsers?.map((user)=>{
                return (
                  <OtherUsers key={user._id} user={user}/>   
                )
            })
        }
       
    </div>
  )
}

export default OtherUser
