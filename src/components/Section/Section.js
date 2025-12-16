// src/components/Section/Section.js

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import styled from 'styled-components';

// --- Styled Component for Section (Basic Styling) ---
const StyledSection = styled(motion.section)`
  padding: 80px 5%;
  min-height: 50vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

// --- Framer Motion Animation Variants ---
const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.17, 0.55, 0.55, 1], // Custom cubic-bezier for smoothness
    },
  },
};

const SectionWrapper = ({ id, children, ...rest }) => {
  // Hook to check if the element is in view
  const [ref, inView] = useInView({
    triggerOnce: true, // Only trigger the animation once
    threshold: 0.1,    // Start animation when 10% of the element is visible
  });

  return (
    <StyledSection
      id={id}
      ref={ref}
      variants={sectionVariants}
      initial="hidden"
      // If inView is true, animate to 'visible', otherwise stay 'hidden'
      animate={inView ? 'visible' : 'hidden'}
      {...rest}
    >
      {children}
    </StyledSection>
  );
};

export default SectionWrapper;