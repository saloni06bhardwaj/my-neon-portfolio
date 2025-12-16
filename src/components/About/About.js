// src/components/About/About.js

import React from 'react';
import SectionWrapper from '../Section/Section';
import {
  AboutContainer,
  ProfileInfo,
  ProfileImageWrapper,
  SkillsSection,
  SkillsGrid,
  SkillTag
} from './About.styled';
import { motion } from 'framer-motion';

const skills = [
  "React", "Node.js", "Express", "MongoDB", "TypeScript", 
  "JavaScript (ES6+)", "Framer Motion", "Styled Components", 
  "REST APIs", "Git/GitHub", "AWS S3", "Docker"
];

const staggerVariants = {
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const skillItem = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 400, damping: 17 }
  },
};

const About = () => {
  return (
    <SectionWrapper id="about">
      <h2>About Me</h2>
      
      <AboutContainer>
        
        {/* Skills Column (Left on Desktop) */}
        <SkillsSection 
          initial="hidden"
          whileInView="visible"
          variants={staggerVariants}
          viewport={{ once: true, amount: 0.2 }}
        >
          <h3 style={{ marginBottom: '20px' }}>Primary Skills & Tools</h3>
          <SkillsGrid>
            {skills.map((skill, index) => (
              <SkillTag key={index} variants={skillItem}>
                {skill}
              </SkillTag>
            ))}
          </SkillsGrid>
        </SkillsSection>

        {/* Profile and Image Column (Right on Desktop) */}
        <ProfileInfo>
          <ProfileImageWrapper>
            {/* IMPORTANT: Replace 'path/to/your/photo.jpg' with your actual image path */}
            {/* The image tag should reference your file path: <img src="path/to/your/photo.jpg" alt="Your Name Profile" /> */}
          </ProfileImageWrapper>
          
          <p>
            Hello! I'm Ram, a developer passionate about building applications where elegant code meets exceptional user experience. My journey began 5 years ago when I first saw the potential of blending modern aesthetics with robust back-end architecture.
          </p>
          <p>
            I specialize in the MERN stack, utilizing React and Framer Motion to deliver high-performance, visually engaging interfaces (like this portfolio!). My focus is always on creating solutions that are scalable, maintainable, and delightful to use.
          </p>
          <p>
            I am currently looking for roles where I can contribute to complex design challenges and collaborate with forward-thinking teams. Let's build something awesome.
          </p>
        </ProfileInfo>
        
      </AboutContainer>
    </SectionWrapper>
  );
};

export default About;