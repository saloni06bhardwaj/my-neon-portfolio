// src/components/Header/Header.styled.js

import styled from 'styled-components';
import { motion } from 'framer-motion';
import { THEME } from '../GlobalStyles';

export const NavContainer = styled(motion.header)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  /* Slightly transparent black background */
  background: rgba(13, 13, 13, 0.9); 
  backdrop-filter: blur(5px); /* Add a slight blur effect */
  z-index: 1000; /* Ensure it stays above other content */
  padding: 15px 5%;
  border-bottom: 1px solid ${THEME.colors.neonBlue}30; /* Subtle neon separator */
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Logo = styled.a`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${THEME.colors.neonBlue};
  text-transform: uppercase;
  letter-spacing: 2px;
  text-shadow: ${THEME.shadows.neonGlow};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    color: ${THEME.colors.text};
    text-shadow: none; /* Tone down the glow slightly on hover */
  }
`;

export const NavLinks = styled.nav`
  display: flex;
  gap: 30px;

  @media (max-width: 768px) {
    /* You would implement a hamburger menu for mobile here */
    display: none; 
  }
`;

export const NavItem = styled.a`
  color: ${THEME.colors.lightGray};
  font-size: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  position: relative;
  cursor: pointer;

  /* Neon underline effect on hover */
  &:after {
    content: '';
    position: absolute;
    width: 0;
    height: 2px;
    bottom: -5px;
    left: 0;
    background-color: ${THEME.colors.neonBlue};
    box-shadow: ${THEME.shadows.neonGlow};
    transition: width 0.3s ease-in-out;
  }

  &:hover {
    color: ${THEME.colors.neonBlue};
  }

  &:hover:after {
    width: 100%;
  }
`;