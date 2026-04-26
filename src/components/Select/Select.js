import React from "react";
import styled from "styled-components";

import { COLORS } from "../../constants";
import Icon from "../Icon";
import { getDisplayedValue } from "./Select.helpers";

const Wrapper = styled.div`
  position: relative;
  width: max-content;
`;
const Native = styled.select`
  position: absolute;
  inset: 0;
  opacity: 0;
  appearance: none;
`;

const Display = styled.div`
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: ${COLORS.transparentGray15};
  color: ${COLORS.gray700};

  ${Native}:hover + & {
    color: ${COLORS.black};
  }

  ${Native}:focus-visible + & {
    outline: 2px solid Highlight;
  }
`;

const Select = ({ value, onChange, children }) => {
  const displayedValue = getDisplayedValue(value, children);

  return (
    <Wrapper>
      <Native value={value} onChange={onChange}>
        {children}
      </Native>
      <Display>
        {displayedValue}
        <Icon id="chevron-down" size={24} strokeWidth={1.5} />
      </Display>
    </Wrapper>
  );
};

export default Select;
