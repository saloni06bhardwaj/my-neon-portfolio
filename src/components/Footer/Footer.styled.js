// src/components/Footer/Footer.styled.js

import styled from 'styled-components';
import { motion } from 'framer-motion';
import { THEME } from '../GlobalStyles';

export const FooterContainer = styled(motion.footer)`
  width: 100%;
  padding: 30px 5%;
  margin-top: 50px;
  background: ${THEME.colors.primaryBlack}80; /* Slightly lighter black */
  border-top: 1px solid ${THEME.colors.neonBlue}30;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const FooterText = styled.p`
  color: ${THEME.colors.lightGray};
  font-size: 0.85rem;
  margin-top: 15px;
  letter-spacing: 1px;
`;

export const FooterLinks = styled.div`
  display: flex;
  gap: 25px;
  margin-bottom: 15px;
`;

export const FooterLink = styled.a`
  color: ${THEME.colors.lightGray};
  font-size: 1.5rem;
  transition: color 0.3s ease;
  
  &:hover {
    color: ${THEME.colors.neonBlue};
    text-shadow: ${THEME.shadows.neonGlow};
  }
`;