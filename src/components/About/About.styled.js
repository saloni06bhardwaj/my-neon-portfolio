// src/components/About/About.styled.js

import styled from 'styled-components';
import { motion } from 'framer-motion';
import { THEME } from '../GlobalStyles';

export const AboutContainer = styled.div`
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr; /* Two equal columns */
  gap: 80px;
  text-align: left;
  margin-top: 30px;

  @media (max-width: 900px) {
    grid-template-columns: 1fr; /* Stack columns on smaller screens */
    gap: 40px;
  }
`;

export const ProfileInfo = styled(motion.div)`
  /* This column contains the image and the main bio text */
  h3 {
    color: ${THEME.colors.neonBlue};
    font-size: 2rem;
    margin-bottom: 20px;
  }
  p {
    color: ${THEME.colors.lightGray};
    line-height: 1.8;
    margin-bottom: 15px;
  }
  
  /* --- NEW: Set order for Desktop View --- */
  @media (min-width: 901px) {
    /* Set ProfileInfo to display in the 2nd position (Right side) */
    order: 2; 
  }
`;

export const ProfileImageWrapper = styled(motion.div)`
  /* --- CRUCIAL CHANGES HERE --- */
  
  /* 1. Define max size and ensure it fits perfectly within the column */
  width: 100%; 
  max-width: 400px; /* Cap the max width of the wrapper */
  height: auto;
  
  margin: 0 auto; /* Center the wrapper within its grid column */
  
  border: 2px solid ${THEME.colors.neonBlue};
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  box-shadow: ${THEME.shadows.neonGlow};
  
  /* 2. Style for the actual image or placeholder */
  & > img, 
  & > div { /* Target both the <img> tag and any placeholder <div> */
    width: 100%;
    height: 100%; 
    display: block;
    object-fit: cover; /* Ensures the image covers the container without distortion */
  }

  /* Placeholder styling (if you're using text/div instead of an actual image) */
  & > div {
    min-height: 300px; /* Ensure the placeholder has a minimum height */
    background: ${THEME.colors.primaryBlack}80;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${THEME.colors.neonBlue};
    font-size: 1.2rem;
  }

  /* Image filter/hover effect */
  & > img {
    filter: grayscale(80%) brightness(80%); 
    transition: filter 0.5s ease;
  }
  
  &:hover img {
    filter: grayscale(0%) brightness(100%); 
  }

  @media (min-width: 901px) {
    order: 2; 
    /* Use grid alignment properties to position within the column */
    justify-self: end; /* Align to the right edge of its column */
  }
`;

export const SkillsSection = styled(motion.div)`
  /* --- NEW: Set order for Desktop View --- */
  @media (min-width: 901px) {
    /* Set SkillsSection to display in the 1st position (Left side) */
    order: 1; 
  }
`;

export const SkillsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 20px;
`;

export const SkillTag = styled(motion.span)`
  display: inline-block;
  padding: 8px 15px;
  background: ${THEME.colors.neonBlue}20; /* Slightly more visible background */
  color: ${THEME.colors.neonBlue};
  border: 1px solid ${THEME.colors.neonBlue}60;
  border-radius: 5px;
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  transition: all 0.2s ease;

  &:hover {
    background: ${THEME.colors.neonBlue}40;
    box-shadow: ${THEME.shadows.neonGlow};
  }
`;