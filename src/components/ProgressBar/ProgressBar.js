/* eslint-disable no-unused-vars */
import React from "react";
import styled from "styled-components";

import { COLORS } from "../../constants";
import VisuallyHidden from "../VisuallyHidden";

const SIZES = {
  small: { height: "0.5rem", padding: "0", radius: "4px" },
  medium: { height: "0.75rem", padding: "0", radius: "4px" },
  large: { height: "1.5rem", padding: "4px", radius: "8px" },
};

const Wrapper = styled.div`
  width: 100%;
`;

const Bar = styled.div`
  background-color: ${COLORS.transparentGray15};
  box-shadow: 0px 2px 4px 0px ${COLORS.transparentGray35} inset;

  border-radius: ${({ $size }) => SIZES[$size].radius};
  padding: ${({ $size }) => SIZES[$size].padding};
  overflow: hidden;
`;
const Progress = styled.div`
  height: ${({ $size }) => SIZES[$size].height};
  width: ${({ $value }) => $value}%;
  background-color: ${COLORS.primary};
  border-radius: ${({ $value }) => ($value > 99 ? "4px" : "4px 0 0 4px")};
`;

const ProgressBar = ({ value, size }) => {
  return (
    <Wrapper>
      <VisuallyHidden>{value}%</VisuallyHidden>
      <Bar
        $size={size}
        role="progressbar"
        aria-label="Loading progress"
        aria-valuenow={value}
      >
        <Progress $value={value} $size={size}></Progress>
      </Bar>
    </Wrapper>
  );
};

export default ProgressBar;
