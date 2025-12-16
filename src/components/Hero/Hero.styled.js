// src/components/Hero/Hero.styled.js

// 1. IMPORT styled AND keyframes from 'styled-components'
import styled, { keyframes } from 'styled-components'; 

// 2. IMPORT motion from 'framer-motion'
import { motion } from 'framer-motion';

// 3. IMPORT THEME from the GlobalStyles file
import { THEME } from '../GlobalStyles'; 

// Keyframe animation for a subtle, pulsating neon glow
const pulseGlow = keyframes`
  0% { text-shadow: ${THEME.shadows.neonGlow}; }
  50% { text-shadow: 0 0 10px ${THEME.colors.neonBlue}AA, 0 0 20px ${THEME.colors.neonBlue}80; }
  100% { text-shadow: ${THEME.shadows.neonGlow}; }
`;

export const HeroContainer = styled(motion.section)`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0 5%;
  text-align: center;
  padding-top: 100px; /* Account for the fixed header */
  position: relative; /* Needed for positioning CodeBlock and SocialIcons */
  overflow: hidden; /* Prevent content from stretching boundaries */
`;

export const PreTitle = styled(motion.p)`
  font-size: 1.2rem;
  color: ${THEME.colors.lightGray};
  margin-bottom: 0.5rem;
  letter-spacing: 2px;
  text-transform: uppercase;
`;

export const Title = styled(motion.h1)`
  font-size: 5.5rem;
  margin-bottom: 0.2rem;
  text-transform: uppercase;
  color: ${THEME.colors.text}; /* Use white for the name for contrast */
  letter-spacing: 8px;
  font-weight: 900;
  text-shadow: none; 

  @media (max-width: 768px) {
    font-size: 3rem;
  }
`;

export const HighlightText = styled(motion.span)`
  font-size: 2.2rem;
  display: block;
  margin-bottom: 2rem;
  color: ${THEME.colors.neonBlue};
  font-weight: 700;
  
  /* Apply the pulsating glow animation */
  animation: ${pulseGlow} 2.5s ease-in-out infinite;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

export const NeonButton = styled(motion.a)`
  display: inline-block;
  padding: 12px 40px;
  border: 2px solid ${THEME.colors.neonBlue};
  color: ${THEME.colors.neonBlue};
  background: transparent;
  text-transform: uppercase;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  box-shadow: ${THEME.shadows.neonGlow};

  &:hover {
    color: ${THEME.colors.primaryBlack};
    background: ${THEME.colors.neonBlue};
    box-shadow: none;
    transform: translateY(-2px);
  }
`;

// --- Classy Added Elements ---

export const CodeBlock = styled(motion.div)`
  position: absolute;
  top: 15%;
  right: 10%;
  width: 250px;
  padding: 15px;
  background: ${THEME.colors.primaryBlack}AA; /* Semi-transparent black */
  border: 1px solid ${THEME.colors.neonBlue}50;
  border-radius: 4px;
  text-align: left;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.4;
  box-shadow: 0 0 5px ${THEME.colors.neonBlue}30;
  
  @media (max-width: 1200px) { right: 5%; }
  @media (max-width: 900px) { display: none; } /* Hide on small screens */
`;

export const CodeLine = styled.p`
  color: ${props => props.highlight ? THEME.colors.neonBlue : THEME.colors.lightGray};
  span {
    color: #90EE90; /* Green variable color */
  }
`;

export const SocialIcons = styled(motion.div)`
  position: absolute;
  bottom: 50px;
  left: 5%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  
  @media (max-width: 900px) {
    position: static;
    flex-direction: row;
    margin-top: 30px;
    gap: 30px;
  }
`;

export const IconLink = styled(motion.a)`
  color: ${THEME.colors.lightGray};
  font-size: 2rem;
  transition: all 0.3s ease;
  
  &:hover {
    color: ${THEME.colors.neonBlue};
    text-shadow: ${THEME.shadows.neonGlow};
    transform: scale(1.1);
  }
`;