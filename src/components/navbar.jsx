import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-[#1B1B1B] text-[#9C9C9C] flex items-center justify-center md:gap-60'>
        <ul className='flex md:ml-10 gap-6 md:gap-10 py-5 text-sm ibm-mono'>
            <li><a href="#home" className='hover:text-white'>Home</a></li>
            <li><a href="#about" className='hover:text-white'>About</a></li>
            <li><a href="#projects" className='hover:text-white'>Project</a></li>
            <li><a href="#Contact" className='hover:text-white'>Contact</a></li>
        </ul>
    </div>
  )
}

export default Navbar