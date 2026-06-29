import styled, { css } from 'styled-components';

export const inputBaseStyle = css`
  width: 100%;
  height: 46px;
  padding: 0 12px;
  border: 1.5px solid #E5E7EB;
  border-radius: 10px;
  font-size: 14px;
  color: #111827;
  background: #fff;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;

  &::placeholder {
    color: #B0B7C3;
    font-size: 13px;
  }

  &:focus {
    border-color: ${({ theme }) => theme.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.primaryBorder}50;
  }

  &:disabled {
    background: #F9FAFB;
    color: #9CA3AF;
    cursor: not-allowed;
  }
`;

export const BaseInput = styled.input`
  ${inputBaseStyle}
`;

export const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

export const Label = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: #374151;
`;

export const ErrorText = styled.span`
  font-size: 12px;
  color: #EF4444;
`;

export const HelperText = styled.span`
  font-size: 12px;
  color: #9CA3AF;
`;
