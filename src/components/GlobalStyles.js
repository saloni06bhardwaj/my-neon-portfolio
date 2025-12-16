// src/components/GlobalStyles.js

import { createGlobalStyle } from 'styled-components';

export const THEME = {
  colors: {
    primaryBlack: '#0D0D0D', // Near-black for background
    neonBlue: '#00F0FF',     // Bright, striking neon blue
    lightGray: '#A0A0A0',
    text: '#FFFFFF',
    textHighlight: '#00F0FF',
  },
  shadows: {
    neonGlow: '0 0 8px rgba(0, 240, 255, 0.6), 0 0 16px rgba(0, 240, 255, 0.4)',
  },
  fonts: {
    // Look up a retro-futuristic or monospaced font on Google Fonts
    main: "'Space Mono', monospace", 
  },
};

const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&display=swap'); /* Example Font */

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: ${THEME.colors.primaryBlack};
    color: ${THEME.colors.text};
    font-family: ${THEME.fonts.main};
    -webkit-font-smoothing: antialiased;
    scroll-behavior: smooth;
  }

  a {
    color: ${THEME.colors.neonBlue};
    text-decoration: none;
    transition: color 0.3s ease;

    &:hover {
      color: ${THEME.colors.text};
    }
  }

  h1, h2, h3 {
    text-shadow: ${THEME.shadows.neonGlow};
    color: ${THEME.colors.neonBlue};
  }
`;

export default GlobalStyles;