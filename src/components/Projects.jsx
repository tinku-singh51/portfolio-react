import React from 'react'
import colorPalette from "../assets/projects/color-palette.png";
import wordCounter from "../assets/projects/word-counter.png";
import portfolio from "../assets/projects/portfolio.png";
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'

const projects = [
  {
    title: "Color Palette Generator",
    description:
      "Interactive tool for generating and previewing color combinations with copy-to-clipboard functionality.",
    image: colorPalette,
    github: "#",
    live: "#",
    tech: ["React", "JavaScript", "CSS"]
  },
  {
    title: "Word Counting Tool",
    description:
      "Real-time word and character counter with dynamic input handling.",
    image: wordCounter,
    github: "#",
    live: "#",
    tech: ["React", "JavaScript", "Tailwind CSS"]
  },
  {
    title: "Personal Portfolio",
    description:
      "Responsive portfolio website showcasing my skills, projects, and journey.",
    image: portfolio,
    github: "#",
    live: "#",
    tech: ["React", "Tailwind CSS", "Framer Motion"]
  }
];

const Projects = () => {
  return (
    <motion.div
    initial={{opacity:0, y:50}}
    whileInView={{opacity:1, y:0}}
    transition={{duration:0.6, ease:'easeOut'}}
    viewport={{once:false}}
    id='projects'
    className='py-20 bg-black text-white'
    >
        <div className='container mx-auto px-6'>
            {/* Heading */}
            <h2 className='text-2xl font-bold text-center mb-4'>My
                <span className='text-purple-600'> Projects</span>
            </h2>
            <p className='text-lg text-gray-400 text-center max-w-2xl mx-auto mb-16'>A selection of my recent work</p>

            <div className='grid grid-cols-1 bg-black md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
            {/* project card */}
            {
              projects.map((project, index)=>(
                <ProjectCard 
                key={index}
                {...project}/>
              ))
            }
            </div>
        </div>
    </motion.div>
  )
}

export default Projects