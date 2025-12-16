// src/components/Projects/Projects.styled.js

import styled from 'styled-components';
import { motion } from 'framer-motion';
import { THEME } from '../GlobalStyles';

export const ProjectsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  width: 100%;
  max-width: 1200px;
  margin-top: 50px;
`;

export const ProjectCard = styled(motion.div)`
  background: rgba(0, 0, 0, 0.3); /* Slightly transparent black */
  border: 1px solid ${THEME.colors.neonBlue}20; /* Faint neon border */
  border-radius: 8px;
  padding: 20px;
  text-align: left;
  transition: all 0.3s ease;
  overflow: hidden;

  &:hover {
    background: rgba(0, 0, 0, 0.5);
    /* Make the card glow brighter on hover */
    box-shadow: ${THEME.shadows.neonGlow}; 
    transform: translateY(-5px);
  }
`;

export const CardTitle = styled.h3`
  font-size: 1.5rem;
  color: ${THEME.colors.neonBlue};
  margin-bottom: 10px;
  text-shadow: ${THEME.shadows.neonGlow};
`;

export const CardDescription = styled.p`
  color: ${THEME.colors.lightGray};
  margin-bottom: 15px;
`;

export const TagList = styled.div`
  margin-top: 15px;
`;

export const Tag = styled.span`
  display: inline-block;
  background: ${THEME.colors.neonBlue}15; /* Very light neon background */
  color: ${THEME.colors.neonBlue};
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 0.8rem;
  margin-right: 8px;
  margin-bottom: 8px;
  font-weight: 700;
`;
export const NeonButton = styled(motion.a)`
  display: inline-block;
  padding: 8px 20px;
  margin-top: 15px; /* Added margin for spacing below description */
  border: 2px solid ${THEME.colors.neonBlue};
  color: ${THEME.colors.neonBlue};
  background: transparent;
  text-transform: uppercase;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  box-shadow: ${THEME.shadows.neonGlow};

  &:hover {
    color: ${THEME.colors.primaryBlack};
    background: ${THEME.colors.neonBlue};
    box-shadow: none;
    transform: scale(1.05); /* Added slight scale on hover */
  }
`;