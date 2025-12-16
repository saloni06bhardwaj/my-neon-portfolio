// src/components/Header/Header.js

import React from 'react';
import { NavContainer, Logo, NavLinks, NavItem } from './Header.styled';

const headerVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { type: "spring", stiffness: 100, delay: 0.5 } 
  },
};

const Header = () => {
  return (
    <NavContainer 
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <Logo href="#hero">
         <span style={{ fontSize: '1rem', fontWeight: '400' }}>My Portfolio</span>
      </Logo>
    
      <NavLinks>
        <NavItem href="#hero">Home</NavItem>
        <NavItem href="#projects">Projects</NavItem>
        {/* These links require you to create the corresponding sections */}
        <NavItem href="#about">About</NavItem>
        <NavItem href="#contact">Contact</NavItem>
      </NavLinks>
    </NavContainer>
  );
};

export default Header;