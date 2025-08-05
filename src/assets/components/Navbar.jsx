import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-center items-center gap-20 h-[11vh]'>
        <section className='flex items-end gap-2'>
            <span className='font-bold text-3xl text-blue-600'>Linkedin</span>
            <i class="fa-brands fa-linkedin fa-2x text-blue-600"></i>
        </section>
        <section className='flex gap-10'>
            <div className="flex flex-col items-center text-gray-600">
                <i class="fa-solid fa-rocket text-2xl"></i>
                <a href="" className='text-xs'>Top Content</a>
            </div>
            <div className="flex flex-col items-center text-gray-600">
                <i class="fa-solid fa-people-group text-2xl"></i>
                <a href="" className='text-xs'>People</a>
            </div>
            <div className="flex flex-col items-center text-gray-600">
                <i class="fa-brands fa-youtube text-2xl"></i>
                <a href="" className='text-xs'>Learning</a>
            </div>
            <div className="flex flex-col items-center text-gray-600">
                <i class="fa-solid fa-briefcase text-2xl"></i>
                <a href="" className='text-xs'>Jobs</a>
            </div>
            <div className="flex flex-col items-center text-gray-600">
                <i class="fa-solid fa-puzzle-piece text-2xl"></i>
                <a href="" className='text-xs'>Games</a>
            </div>
            <div className="flex flex-col items-center text-gray-600">
                <i class="fa-solid fa-laptop text-2xl"></i>
                <a href="" className='text-xs'>Get the app</a>
            </div>
        </section>
        <section>
            <a href="" className='font-medium text-xl text-gray-700'>Join now</a>
        </section>
        <section className='flex items-center justify-center border-2 w-24 h-12 border-blue-600 rounded-full'>
            <a href="" className=''>Sign in</a>
        </section>
    </div>
  )
}

export default Navbar