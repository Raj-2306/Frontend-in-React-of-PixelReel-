import React from 'react'

const Footer = () => {
  return (
    <footer className="flex h-24 w-full items-center justify-between bottom-0 px-8 text-white bg-black">
      <div className="flex items-center gap-2.5">
       
        <div className='flex flex-col'>
        <span className="text-xl font-bold">PixelReel</span>
        <span className='w-100 '>Enjoy unlimited entertainment in HD quality.</span>
        </div>
      </div>

      <p className="text-base text-white/55">
        © 2026 PixelReel. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer