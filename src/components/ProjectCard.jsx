import React from 'react'

const ProjectCard = ({title, description, image, tech }) => {
  return (
    <div className='bg-zinc-900 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300 cursor-pointer flex flex-col h-full'>
        <img src={image} alt={title} className='w-full h-60 object-cover'/>
        <div className='p-6 flex flex-col flex-1'>
            <h3 className='text-xl font-semibold mb-2'>{title}</h3>
            <p className='text-gray-400 mb-4 flex-1'>{description}</p>
            <div className='flex flex-wrap gap-2 mb-4'>
                {tech.map((item, index)=>(
                    <span key={index} className='px-3 py-1 bg-zinc-600 rounded-full text-sm'>
                        {item}
                    </span>
                ))}
            </div>
            <div className='flex gap-2'>
                <a href="#" className='flex-1 text-center px-6 py-3 bg-purple-400 rounded-lg font-medium hover:bg-purple-700 transition duration-300'>
                    View Demo
                </a>
                <a href="#" className='flex-1 text-center transtion duratrion-300 px-6 py-3 border border-purple-700 rounded-lg font-medium hover:bg-purple-700'>Code</a>
            </div>
        </div>
    </div>
  )
}

export default ProjectCard