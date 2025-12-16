// src/components/Contact/Contact.styled.js

import styled from 'styled-components';
import { motion } from 'framer-motion';
import { THEME } from '../GlobalStyles';

export const ContactForm = styled(motion.form)`
  max-width: 600px;
  width: 100%;
  margin: 50px auto 0;
  padding: 40px;
  background: rgba(0, 0, 0, 0.4); /* Dark, transparent background */
  border: 1px solid ${THEME.colors.neonBlue}50;
  border-radius: 8px;
  box-shadow: 0 0 15px ${THEME.colors.neonBlue}30; /* Subtle outer glow */
  text-align: center;
`;

export const FormGroup = styled.div`
  margin-bottom: 20px;
  text-align: left;
`;

export const Label = styled.label`
  display: block;
  color: ${THEME.colors.neonBlue};
  margin-bottom: 8px;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.9rem;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  background: ${THEME.colors.primaryBlack}; /* Pure black input background */
  border: 1px solid ${THEME.colors.lightGray}40;
  border-radius: 4px;
  color: ${THEME.colors.text};
  font-family: ${THEME.fonts.main};
  font-size: 1rem;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${THEME.colors.neonBlue};
    box-shadow: 0 0 10px ${THEME.colors.neonBlue}80; /* Stronger neon glow on focus */
  }

  &::placeholder {
    color: ${THEME.colors.lightGray}70;
  }
`;

export const TextArea = styled.textarea`
  ${Input} /* Inherit styles from Input for consistency */
  min-height: 150px;
  resize: vertical;
`;

export const SubmitButton = styled(motion.button)`
  /* Use the NeonButton style, but for a form submit button */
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
  margin-top: 10px;

  &:hover {
    color: ${THEME.colors.primaryBlack};
    background: ${THEME.colors.neonBlue};
    box-shadow: none;
    transform: translateY(-2px);
  }
`;