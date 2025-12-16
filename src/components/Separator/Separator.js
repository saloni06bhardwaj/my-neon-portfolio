// src/components/Separator/Separator.js

import React from 'react';
import { SeparatorContainer, NeonLine } from './Separator.styled';

const Separator = () => {
  return (
    <SeparatorContainer
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.5 }}
    >
      <NeonLine />
    </SeparatorContainer>
  );
};

export default Separator;