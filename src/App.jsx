import { useState } from 'react';
import './App.css';
import './index.css';
import Signup from './Components/Signup';
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import Login from './Components/Login';
import HomePage from './Components/HomePage';


const router=createBrowserRouter([
  {
    path:'/',
    element:<HomePage></HomePage>
  }, 
  {
    path:'/register',
    element:<Signup></Signup>
  },
   {
    path:'/login',
    element:<Login></Login>
  }
])
function App() {
  return (
    <>
    <div className='p-4 h-screen flex items-center justify-center'>
      <RouterProvider router={router}></RouterProvider>
      
    </div>
    </>
  )
}

export default App
