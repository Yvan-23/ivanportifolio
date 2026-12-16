import React, { useState } from 'react'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#Contact' },
]

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className='sticky top-0 z-50 w-full bg-[#1B1B1B]/95 backdrop-blur border-b border-white/10 text-[#9C9C9C]'>
      <nav className='flex items-center justify-between px-6 h-16 md:justify-center md:gap-60'>
        {/* Logo / name */}
        <a href='#home' className='ibm-mono text-white font-semibold text-sm tracking-wide md:hidden'>
          <span className='text-[#3F8E00]'>&lt;</span>Yvan<span className='text-[#3F8E00]'>/&gt;</span>
        </a>

        {/* Desktop links */}
        <ul className='hidden md:flex gap-10 text-sm ibm-mono'>
          {links.map((link) => (
            <li key={link.name}>
              <a href={link.href} className='hover:text-white transition-colors'>
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label='Toggle menu'
          aria-expanded={open}
          className='md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 rounded-lg border border-white/10 active:bg-white/10'
        >
          <span className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-5 bg-white transition-opacity duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className='flex flex-col px-6 pb-4 ibm-mono text-sm'>
          {links.map((link, i) => (
            <li key={link.name} className='border-t border-white/10'>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className='flex items-center gap-4 py-4 hover:text-white active:text-white'
              >
                <span className='text-[#3F8E00] text-xs'>0{i + 1}</span>
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Navbar