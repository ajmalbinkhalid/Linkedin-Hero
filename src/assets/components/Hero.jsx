import React from 'react'

const Hero = () => {
    return (
        <div className='flex h-[82vh] mt-[7vh]'>
            <section className='flex flex-col w-1/2'>
                <aside className='flex flex-col justify-center gap-10 pl-50'>
                    <div className='max-w-xl'>
                        <h1 className='text-5xl text-gray-500'>Welcome to your professional community</h1>
                    </div>
                    <div className='flex flex-col gap-4'>
                        <div className='flex items-center justify-center gap-3 border-2 w-100 h-10 border-gray-600 rounded-full'>
                            <i class="fa-brands fa-google text-xl text-blue-600"></i>
                            <span className='font-medium'>Continue with Google</span>
                        </div>
                        <div className='flex items-center justify-center gap-3 border-2 w-100 h-10 border-gray-600 rounded-full'>
                            <i class="fa-brands fa-microsoft text-xl text-blue-600"></i>
                            <span className='font-medium'>Continue with Microsoft</span>
                        </div>
                        <div className='flex items-center justify-center border-2 w-100 h-10 border-gray-600 rounded-full'>
                            <span className='font-medium'>Sign in with email</span>
                        </div>


                    </div>
                    <div className='flex flex-col justify-center items-center text-xs max-w-fit'>
                        <p className=''>By clicking Continue to join or sign in, you agree to LinkedIn’s <span className='text-blue-600 font-medium'>User</span></p>
                        <p className=''>
                            <span className='text-blue-600 font-medium'>Agreement, Privacy Policy</span>, and <span className='text-blue-600 font-medium'>Cookie Policy</span>.
                        </p>

                    </div>
                    <div className='flex flex-col justify-center items-center text-md max-w-100'>
                        <p className=''>New to LinkedIn? <span className='text-blue-600 font-medium'>Join now</span></p>
                    </div>
                </aside>
            </section>
            <section className='w-1/2'>
                <img src="/Linkedin-Hero/images/image.png" alt="" />
            </section>
        </div>
    )
}

export default Hero