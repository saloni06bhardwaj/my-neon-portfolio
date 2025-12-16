// src/components/Projects/Projects.js

import React from 'react';
import SectionWrapper from '../Section/Section';
import {
  ProjectsContainer,
  ProjectCard,
  CardTitle,
  CardDescription,
  TagList,
  Tag,
  NeonButton
} from './Projects.styled';
import { THEME } from '../GlobalStyles';


// Data for your projects
const projectData = [
  {
    title: "Neon E-Commerce Store",
    description: "Full-stack application built with MERN stack, featuring secure payment processing and user authentication.",
    tags: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    link: "#"
  },
  {
    title: "Real-time Chat App",
    description: "A WebSocket-based chat application demonstrating real-time communication capabilities and UI state management.",
    tags: ["React", "Socket.IO", "Redux", "Styled-Components"],
    link: "#"
  },
  // Add more projects here
];

// Animation variants for the individual project cards
const cardItem = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 }
  },
};

const Projects = () => {
  return (
    <SectionWrapper id="projects">
      <h2>My Portfolio Work</h2>
      <p style={{ color: THEME.colors.lightGray, marginTop: '10px' }}>
        A collection of projects showcasing technical and aesthetic skills.
      </p>

      {/* The ProjectsContainer uses Framer Motion's stagger property */}
      <ProjectsContainer
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: {
              staggerChildren: 0.1, // Stagger cards by 0.1 seconds
            },
          },
        }}
      >
        {projectData.map((project, index) => (
          <ProjectCard 
            key={index} 
            variants={cardItem} 
            // Optional: Add a subtle pulse animation when visible
            whileInView={{
              scale: [1, 1.01, 1], // Pulse effect
              transition: { duration: 0.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 2 }
            }}
            viewport={{ once: true, amount: 0.1 }}
          >
            <CardTitle>{project.title}</CardTitle>
            <CardDescription>{project.description}</CardDescription>
            <TagList>
              {project.tags.map((tag, i) => (
                <Tag key={i}>{tag}</Tag>
              ))}
            </TagList>
            <NeonButton 
                href={project.link} 
                target="_blank" 
                style={{ marginTop: '20px' }}
            >
                View Project
            </NeonButton>
          </ProjectCard>
        ))}
      </ProjectsContainer>
    </SectionWrapper>
  );
};

export default Projects;