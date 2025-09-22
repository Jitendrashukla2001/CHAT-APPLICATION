import axios from 'axios'
import React,{useState} from 'react'
import toast from 'react-hot-toast'
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import { setAuthUser } from '../redux/userSlice';

function Login() {
  const navigate=useNavigate();
  const dispatch=useDispatch();
  const [user,setUser]=useState({
        userName:"",
        password:"",
      })
    
      const onSubmitHandler=async (e)=>
      {
        try {
          e.preventDefault();
          // console.log(user)
          const response=await axios.post('http://localhost:3000/api/v1/user/login',user,{headers:{"Content-Type":'application/json'},withCredentials:true});
          // console.log(response)
          if(response.data.success)
          {
            toast(response.data.message);
            dispatch(setAuthUser(response?.data))
        setUser({
        userName:"",
        password:"",   
      })
      navigate('/');
      }
          // console.log(response)
        } catch (error) {
          toast.error(error.response.data.message)
          // console.log(error);
        }
        
     
    
      }
  return (

    <>
      <div className='min-w-96'>
        <div className='h-full w-full p-6 bg-gray-400 rounded-md bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border border-gray-100'>
          <h1 className='text-3xl font-bold text-center text-gray-300'>Login</h1>
          <form action="">
            <div>
              <label htmlFor="label p-2">
                <span className='text-base label-text'>Username</span></label>
              <input className='w-full input input-border h-10' type='text' value={user.userName} onChange={(e)=>setUser({...user,userName:e.target.value})} placeholder='Jitendra' />

            </div>
            <div>
              <label htmlFor="label p-2">
                <span className='text-base label-text'>Password</span></label>
              <input className='w-full input input-border h-10' type='text' value={user.password} onChange={(e)=>setUser({...user,password:e.target.value})} placeholder='password' />

            </div>
           
              <p className='items-center text-center m-2'>Don't have an account?  <Link to='/register'>SignUp</Link></p>
      
            <div>
           <button className="btn btn-neutral w-full p-2" onClick={onSubmitHandler}>Login</button>
            </div>

          </form>
        </div>
      </div>
    </>
  )
}

export default Login
