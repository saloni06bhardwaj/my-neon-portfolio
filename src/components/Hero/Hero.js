// src/components/Hero/Hero.js

import React from 'react';
import { HeroContainer, Title, HighlightText, PreTitle, NeonButton, CodeBlock, CodeLine, SocialIcons, IconLink } from './Hero.styled';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'; // Import icons

// Define the animation variants for Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 1.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 120, damping: 12 },
  },
};

const CodeBlockVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, delay: 1.8 } }
};

const SocialIconsVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      delay: 2.0, 
      staggerChildren: 0.1, 
      type: 'spring', stiffness: 100 
    } 
  }
};


const Hero = () => {
  return (
    <HeroContainer
      id="hero"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* 1. MAIN TEXT ELEMENTS (Staggered Animation) */}
      <PreTitle variants={itemVariants}>
        Welcome to my digital space
      </PreTitle>

      <Title variants={itemVariants}>
        I'M Ram
      </Title>
      
      <HighlightText variants={itemVariants}>
        A FULL-STACK DEVELOPER FOCUSED ON AESTHETICS
      </HighlightText>
      
      <NeonButton 
        href="#projects" 
        variants={itemVariants} 
        whileHover={{ scale: 1.05, boxShadow: '0 0 15px rgba(0, 240, 255, 1)' }} 
      >
        Explore My Work
      </NeonButton>

      {/* 2. THE FLOATING CODE BLOCK */}
      <CodeBlock 
        variants={CodeBlockVariants}
        initial="hidden"
        animate="visible"
      >
        <CodeLine highlight>const <span>Skillset</span> = &#123;</CodeLine>
        <CodeLine>  FrontEnd: 'React/Framer Motion',</CodeLine>
        <CodeLine>  BackEnd: 'Node.js/Express',</CodeLine>
        <CodeLine highlight>&#125;;</CodeLine>
        <CodeLine style={{marginTop: '10px'}}>console.log(<span>Skillset.FrontEnd</span>);</CodeLine>
      </CodeBlock>
      
      {/* 3. SOCIAL MEDIA ICONS */}
      <SocialIcons 
        variants={SocialIconsVariants}
        initial="hidden"
        animate="visible"
      >
        <IconLink href="https://github.com/yourusername" target="_blank" whileHover={{ scale: 1.2 }}>
          <FaGithub />
        </IconLink>
        <IconLink href="https://linkedin.com/in/yourusername" target="_blank" whileHover={{ scale: 1.2 }}>
          <FaLinkedin />
        </IconLink>
        <IconLink href="https://twitter.com/yourusername" target="_blank" whileHover={{ scale: 1.2 }}>
          <FaTwitter />
        </IconLink>
      </SocialIcons>
      
    </HeroContainer>
  );
};

export default Hero;