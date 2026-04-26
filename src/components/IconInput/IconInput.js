import React from "react";
import styled from "styled-components";

import { COLORS } from "../../constants";

import Icon from "../Icon";
import VisuallyHidden from "../VisuallyHidden";

const SIZES = {
  small: { fontSize: "0.875rem", border: "1px", iconSize: 16 },
  large: { fontSize: "1.125rem", border: "2px", iconSize: 24 },
};

const Input = styled.input`
  border: none;
  background: transparent;
  font-size: ${({ $size }) => SIZES[$size].fontSize};
  font-weight: 700;
  color: inherit;

  &::placeholder {
    color: ${COLORS.gray500};
    font-weight: 400;
  }

  &:focus {
    outline: none;
  }
`;

const Wrapper = styled.label`
  display: flex;
  gap: 8px;

  width: ${({ $width }) =>
    typeof $width === "number" ? `${$width}px` : $width ?? "auto"};
  border-bottom: ${({ $size }) =>
    `${SIZES[$size].border} solid ${COLORS.black}`};
  align-items: center;
  color: ${COLORS.gray700};

  &:hover {
    color: ${COLORS.black};
  }

  border-radius: 2px;
  &:has(${Input}:focus-visible) {
    outline: 2px solid Highlight;
    outline-offset: 2px;
  }
`;

const IconInput = ({ label, icon, width = 250, size, ...delegated }) => {
  return (
    <Wrapper $width={width} $size={size}>
      <VisuallyHidden>{label}</VisuallyHidden>
      <Icon id={icon} size={SIZES[size].iconSize} strokeWidth={1.5} />
      <Input $size={size} {...delegated} />
    </Wrapper>
  );
};

export default IconInput;
