// src/components/Separator/Separator.styled.js

import styled from 'styled-components';
import { motion } from 'framer-motion';
import { THEME } from '../GlobalStyles';

export const SeparatorContainer = styled(motion.div)`
  width: 100%;
  height: 10px; /* Height of the container for the separator */
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 50px 0;
  overflow: hidden;
`;

export const NeonLine = styled(motion.div)`
  width: 80%;
  height: 2px;
  background: ${THEME.colors.neonBlue};
  /* Complex, subtle glow */
  box-shadow: 0 0 10px ${THEME.colors.neonBlue}40, 
              0 0 20px ${THEME.colors.neonBlue}20; 
  /* Skew/angle the line for a dynamic, classy look */
  transform: skewX(-20deg); 
  
  @media (max-width: 768px) {
    width: 90%;
    transform: skewX(-10deg);
  }
`;