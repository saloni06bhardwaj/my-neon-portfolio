// src/components/Footer/Footer.js

import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { 
  FooterContainer, 
  FooterText, 
  FooterLinks, 
  FooterLink 
} from './Footer.styled';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <FooterContainer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
    >
      <FooterLinks>
        <FooterLink href="#hero" aria-label="Back to top">
          Top
        </FooterLink>
        <FooterLink href="#projects">
          Projects
        </FooterLink>
        <FooterLink href="#contact">
          Contact
        </FooterLink>
      </FooterLinks>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '15px' }}>
          <FooterLink href="https://github.com/yourusername" target="_blank" aria-label="GitHub">
            <FaGithub />
          </FooterLink>
          <FooterLink href="https://linkedin.com/in/yourusername" target="_blank" aria-label="LinkedIn">
            <FaLinkedin />
          </FooterLink>
          <FooterLink href="https://twitter.com/yourusername" target="_blank" aria-label="Twitter">
            <FaTwitter />
          </FooterLink>
      </div>
      
      <FooterText>
        © {currentYear} RAM. All rights reserved. | Built with React & Neon Vibes.
      </FooterText>
    </FooterContainer>
  );
};

export default Footer;