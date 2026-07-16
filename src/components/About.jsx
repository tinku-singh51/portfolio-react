import React from 'react'
import { motion } from 'framer-motion'
import { assets } from '../assets/assets'
import { FaCode, FaCodeBranch, FaLightbulb, FaPaintBrush } from 'react-icons/fa'

const aboutInfo = [
  {
    icon: FaLightbulb,
    title: "Innovative",
    description: "I love creating unique solutions to complex problems with cutting-edge technologies."
  },
  {
    icon: FaPaintBrush,
    title: "Design Oriented",
    description: "Beautiful design and user experience are at the heart of everything I create"
  },
  {
    icon: FaCodeBranch,
    title: "Clean Code",
    description: "I write maintainable efficient code following best practices and modern pattern."
  }
]

const About = () => {
  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration: 0.6, ease: 'easeOut'}}
    viewport={{once:true}}
    id='about'
    className='py-20 bg-black text-white'
    >
      <div className='container mx-auto px-6'>
        {/* Heading */}
        <h2 className='text-2xl font-bold text-center mb-4 '>About
          <span className='text-purple-600'> Me</span>
        </h2>
        <p className='text-lg text-gray-400 text-center max-w-2xl mx-auto mb-16'>Get to know more about my background and passion</p>

        {/* image + myjourney */}
        <div className='flex flex-col md:flex-row items-center gap-12'>
          {/* image */}
          <div className='md:w-1/2 rounded-2xl overflow-hidden'>
            <motion.img
            initial={{opacity:0, y:50}}
            whileInView={{opacity:1, y:0}}
            transition={{duration: 0.6, ease: 'easeOut'}}
            viewport={{once:false, amount:0.2}}
            className='w-full h-full object-cover'
            src={assets.profileImg} alt="profile" />
          </div>
          {/* Text Content */}
          <motion.div
          initial={{opacity:0, y:50}}
          whileInView={{opacity:1, y:0}}
          transition={{duration: 0.6, ease: 'easeOut'}}
          viewport={{once:false, amount:0.2}}
          className='md:w-1/2'
          >
            <div className='rounded-2xl p-8'>
              <h3 className='text-2xl font-semibold mb-6'>My Journey</h3>
              <p className='text-gray-300 mb-6'>My journey into web development started with curiosity and a passion for creating things on the web. I began by learning HTML, CSS, and JavaScript, then gradually explored modern technologies like React and Tailwind CSS. Every project has helped me strengthen my problem-solving skills and deepen my understanding of frontend development.</p>

              <p className='text-gray-300 mb-6'>Along the way, I gained practical experience during my internship, where I worked with PHP and learned the importance of writing clean, maintainable code. I believe learning never stops, so I continue building projects, exploring new technologies, and improving my skills every day with the goal of becoming a skilled full-stack developer.</p>

              {/* cards */}
              <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {
                  aboutInfo.map((data, index)=>(
                    <div key={index} className='bg-zinc-900 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-2 cursor-pointer'>
                      <div className='text-purple-600 text-3xl mb-2'>
                        <data.icon />
                      </div>
                      <h3 className='text-l font-semibold mb-1'>{data.title}</h3>
                      <p className='text-gray-400'>{data.description}</p>
                    </div>
                  ))
                }
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default About