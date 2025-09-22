import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

function Signup() {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    fullName: "",
    userName: "",
    password: "",
    confirmPassword: "",
    gender: ""
  })

  const handleCheckbox = (gender) => {
    setUser({ ...user, gender });
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:3000/api/v1/user/register', user, {
        headers: { "Content-Type": 'application/json' },
        withCredentials: true,
      })
      if (response.data.success) {
        toast(response.data.message);
        setUser({
          fullName: "",
          userName: "",
          password: "",
          confirmPassword: "",
          gender: ""
        })
         navigate('/login');
      }

      console.log(response)
    } catch (error) {
      toast.error(error.response.data.message)
      console.log(error)
    }
    console.log(user)

  }

  return (
    <>
      <div className='min-w-96'>
        <div className='h-full w-full p-6 bg-gray-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border border-gray-100'>
          <h1 className='text-3xl font-bold text-center text-gray-300'>Signup</h1>
          <form action="">
            <div>
              <label htmlFor="label p-2">
                <span className='text-base label-text'>Full Name</span></label>
              <input type="text" value={user.fullName} onChange={(e) => setUser({ ...user, fullName: e.target.value })} className='w-full input input-border h-10' placeholder='Jitendra' />

            </div>
            <div>
              <label htmlFor="label p-2">
                <span className='text-base label-text'>Username</span></label>
              <input type="text" value={user.userName} onChange={(e) => setUser({ ...user, userName: e.target.value })} className='w-full input input-border h-10' placeholder='Username' />

            </div>
            <div>
              <label htmlFor="label p-2">
                <span className='text-base label-text'>Password</span></label>
              <input type="text" value={user.password} onChange={(e) => setUser({ ...user, password: e.target.value })} className='w-full input input-border h-10' placeholder='Password' />
            </div>
            <div>
              <label htmlFor="label p-2">
                <span className='text-base label-text'>Confirm Password</span></label>
              <input type="text" value={user.confirmPassword} onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })} className='w-full input input-bordered h-10' placeholder='Confirm Password' />
            </div>
            <div className='flex items-center my-3'>
              <div className='flex items-center p-2'>
                <p>Male</p>
                <input type="checkbox" onChange={() => handleCheckbox('male')} checked={user.gender === "male"} defaultChecked className="checkbox" />
              </div>
              <div className='flex items-center'>
                <p>Female</p>
                <input type="checkbox" onChange={() => handleCheckbox('female')} checked={user.gender === 'female'} defaultChecked className="checkbox" />
              </div>
            </div>

            <p className='items-center text-center'>Already have an account? <Link to='/login'>Login</Link></p>

            <div>
              <button className="btn btn-neutral w-full p-2 my-2" onClick={onSubmitHandler}>Sign Up</button>
            </div>

          </form>
        </div>
      </div>
    </>
  )
}

export default Signup
