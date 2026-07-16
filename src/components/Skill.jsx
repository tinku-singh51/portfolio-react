import React from 'react'
import { motion } from 'framer-motion'
import { FaLightbulb, FaReact } from 'react-icons/fa'
import { span } from 'framer-motion/client'

const skills = [
  {
    icon: FaReact,
    title: "Frontend Devlopment",
    description: "Building responsive and interactive user interfaces with modern frameworks.",
    tags: ["React", "JavaScript", "Tailwind", "Framer Motion"]
  },
]

const Skill = () => {
  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:0.6, ease:'easeOut'}}
    viewport={{once:false}}
    id='skills'
    className='py-20 bg-black text-white'
    >
        <div className='container mx-auto px-6'>
            {/* Heading */}
            <h2 className='text-2xl font-bold text-center mb-4'>My
                <span className='text-purple-600'> Skills</span>
            </h2>
            <p className='text-lg text-gray-400 text-center max-w-2xl mx-auto mb-16'>Technologies I work with to bring ideas to life</p>
        </div>
        
        {/* cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto'>
          {
            skills.map((skill, index)=>(
              <div key={index} className='bg-zinc-900 rounded-2xl p-6 hover:-translate-y-2 transition durtion-300 cursor-pointer'>
                <div className='flex items-center mb-4'>
                  <skill.icon className='w-12 h-12 text-purple-600' />
                  <h3 className='text-xl font-semibold px-3'>{skill.title}</h3>
                </div>
                <p className='text-gray-400 mb-4'>{skill.description}</p>
                <div className='flex flex-wrap gap-2'>
                  {skill.tags.map((tech)=>(
                    <span key={tech} className='px-3 py-1 bg-zinc-600 rounded-full text-sm'>{tech}</span>
                  ))}
                </div>
              </div>
            ))
          }
        </div>
    </motion.div>
  )
}

export default Skill