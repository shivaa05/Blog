import React from 'react'
import { assets } from '../assets/assets'

const AdminSidebar = () => {
  return (
    <div className='w-80 h-full border-r-2 gap-8 pr-3 pt-10 flex flex-col items-end'>
      <button className='w-64 gap-5 py-2 px-3 items-center flex border-[2px] border-gray-500 rounded-lg shadow-[-3px_3px_10px_gray]'>
        <img src={assets.add_icon} alt="" className='h-7' />
        <div className='text-lg font-semibold'>Add a blog</div>
      </button>
      <button className='w-64 gap-5 py-2 px-3 items-center flex border-[2px] border-gray-500 rounded-lg shadow-[-3px_3px_10px_gray]'>
        <img src={assets.blog_icon} alt="" className='h-7' />
        <div className='text-lg font-semibold'>Blog lists</div>
      </button>
      <button className='w-64 gap-5 py-2 px-3 items-center flex border-[2px] border-gray-500 rounded-lg shadow-[-3px_3px_10px_gray]'>
        <img src={assets.email_icon} alt="" className='h-7' />
        <div className='text-lg font-semibold'>Subscriptions</div>
      </button>
    </div>
  )
}

export default AdminSidebar
