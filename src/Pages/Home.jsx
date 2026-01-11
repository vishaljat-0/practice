import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function Home() {
    const naviga= useNavigate()
  return (
    <div className='absolute z-0 transform -translate-1/2  left-[50%] top-[50%]'>
      <div className="content bg-amber-800 p-20 flex flex-col  justify-center items-center gap-5 rounded-2xl w-fit h-fit">
        <h1 className='text-3xl ' >This is Home Page </h1>
      <h2 className='text-2xl'>IF You Want To Explore Our Products Click Below!</h2>
      <button onClick={()=>(naviga('/products'))} className='bg-green-400  px-2 py-1  active:scale-95 ease-in   '>Click to see </button>
      </div>
    </div>
  )
}

export default Home