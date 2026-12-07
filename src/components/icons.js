// src/components/icons.js
// Material arrow icons from react-icons, styled to match the previous
// @mui/icons-material defaults (24px, inline-block) without pulling in MUI.

import styled from 'styled-components';
import { MdArrowBack, MdArrowForward, MdArrowUpward } from 'react-icons/md';

const muiLike = `
  font-size: 1.5rem;
  width: 1em;
  height: 1em;
  display: inline-block;
  flex-shrink: 0;
  user-select: none;
`;

export const ArrowBack = styled(MdArrowBack)`${muiLike}`;
export const ArrowForward = styled(MdArrowForward)`${muiLike}`;
export const ArrowUpward = styled(MdArrowUpward)`${muiLike}`;
