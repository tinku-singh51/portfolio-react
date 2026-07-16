import React from 'react'
import { motion } from 'framer-motion'

const workData = [
  {
    company: "Avenux Techspire",
    role: "WordPress Developer / SEO Specialist",
    duration: "Feb 2025 – Mar 2026",
    location: "Ranchi, Jharkhand",
    description:
      "Managed SEO, customized WordPress websites, performed PHP backend fixes, and maintained 9+ client websites across legal, medical, and educational industries."
  },
  {
    company: "Avenux Softech",
    role: "WordPress Developer Intern",
    duration: "Mar 2023 – Nov 2023",
    location: "Remote",
    description:
      "Developed responsive WordPress websites, customized themes and plugins, and collaborated with the team to deliver high-quality client projects."
  }
];

const Work = () => {
  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:0.6, ease:'easeOut'}}
    viewport={{once:false}}
    id='experience'
    className='py-20 bg-black text-white'
    >
        <div className='container mx-auto px-6'>
            {/* Heading */}
            <h2 className='text-2xl font-bold text-center mb-4'>Work
                <span className='text-purple-600'> Experience</span>
            </h2>
            <p className='text-lg text-gray-400 text-center max-w-2xl mx-auto mb-16'>My professional journey so far</p>

            <div className='max-w-3xl mx-auto'>
                <div className='space-y-12'>
                    {
                        workData.map((data, index)=>(
                            <div key={index}
                             className="
                                relative pl-12
                                before:content-['']
                                before:absolute
                                before:left-0
                                before:top-0
                                before:w-[2px]
                                before:h-full
                                before:bg-purple-500
                                cursor-pointer
                                hover:-translate-y-2
                                transition-all
                                duration-300
                            "
                            >
                                {/* timeline */}
                                <div className="absolute -left-[7px] top-6 w-4 h-4 rounded-full bg-purple-500 border-4 border-black">

                                </div>
                                {/* Box */}
                                    <div className="bg-zinc-900 rounded-xl p-6 border border-zinc-800 hover:border-purple-500 transition-all duration-300">
                                        <span className="text-sm text-purple-400">
                                            {data.duration}
                                        </span>

                                        <h3 className="text-xl font-bold mt-2">
                                            {data.role}
                                        </h3>

                                        <h4 className="text-lg text-gray-300 mt-1">
                                            {data.company}
                                        </h4>

                                        <p className="text-sm text-gray-500 mb-4">
                                            {data.location}
                                        </p>

                                        <p className="text-gray-400 leading-7">
                                            {data.description}
                                        </p>
                                    </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    </motion.div>
  )
}

export default Work