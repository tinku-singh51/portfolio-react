import React, { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);

  return (
    <nav className='fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md py-4 px-8 shadow-lg'>
        <div className='container mx-auto flex justify-between items-center'>
            <div>
                <a href="#" className='text-3xl font-bold text-white'>
                    Tinku
                    <span className='text-purple-400'>Dev</span>
                    <div className='w-4 h-4 bg-purple-400 rounded-full'></div>
                </a>
            </div>
            <div className='hidden md:flex space-x-10'>
                <a href="#home" className='relative text-white/80 transition duration-300 hover:text-purple-400 group pb-2'>
                    <span>Home</span>
                    <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href="#about" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                    <span>About</span>
                    <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href="#skills" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                    <span>Skills</span>
                    <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href="#projects" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                    <span>Projects</span>
                    <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href="#experience" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                    <span>Experience</span>
                    <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full'></span>
                </a>

                <a href="#contact" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                    <span>Contact</span>
                    <span className='absolute left-0 bottom-1 w-0 h-0.5 bg-purple-400 transition-all duration-300 group-hover:w-full'></span>
                </a>
            </div>

            <div className='md:hidden text-white'>
                {
                    showMenu ? 
                    <FaXmark onClick={()=> setShowMenu(!showMenu)} className='text-2xl cursor-pointer'/>:
                    <FaBars onClick={()=> setShowMenu(!showMenu)} className='text-2xl cursor-pointer'/>

                }
            </div>
        </div>


        {
            showMenu && (
                <div className='md:hidden mt-4 bg-dark-300 h-screen rounded-lg-p-4 '>
                    <div className='flex flex-col items-center space-y-6'>
                        <a onClick={()=> setShowMenu(!showMenu)} href="#home" className='relative text-white/80 transition duration-300 hover:text-purple-400 group pb-2'>
                            <span>Home</span>
                        </a>

                        <a onClick={()=> setShowMenu(!showMenu)} href="#about" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                            <span>About</span>
                        </a>

                        <a onClick={()=> setShowMenu(!showMenu)} href="#skills" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                            <span>Skills</span>
                        </a>

                        <a onClick={()=> setShowMenu(!showMenu)} href="#projects" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                            <span>Projects</span>
                        </a>

                        <a onClick={()=> setShowMenu(!showMenu)} href="#experience" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                            <span>Experience</span>
                        </a>

                        <a onClick={()=> setShowMenu(!showMenu)} href="#contact" className='relative text-white/80 transition duration-300 hover:text-purple-400 group'>
                            <span>Contact</span>
                        </a>
                    </div>
                </div>
            )
        }

    </nav>
  )
}

export default Navbar