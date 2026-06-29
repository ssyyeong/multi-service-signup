import { useState } from 'react';
import styled from 'styled-components';
import { useFormContext } from 'react-hook-form';
import { BaseInput, FieldWrapper, Label, ErrorText } from '../common/inputs';
import { fieldValidations, type SignupFormData } from '../../features/signup/types';
import { EyeIcon, EyeOffIcon } from '../common/icons';
import type { FieldType } from '../../config/types';

interface InputFieldProps {
  name: FieldType & keyof SignupFormData;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}

const InputRow = styled.div`
  position: relative;
`;

const ToggleButton = styled.button`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  color: #9CA3AF;
  transition: color 0.15s, background 0.15s;

  &:hover {
    color: #4B5563;
    background: #F3F4F6;
  }
`;

const PasswordInput = styled(BaseInput)`
  padding-right: 44px;
`;

export function InputField({
  name,
  label,
  type = 'text',
  placeholder,
  autoComplete,
}: InputFieldProps) {
  const {
    register,
    getValues,
    formState: { errors },
  } = useFormContext<SignupFormData>();

  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;
  const error = errors[name];

  const rules = fieldValidations[name](
    name === 'passwordConfirm' ? getValues : undefined
  );

  const InputComponent = isPassword ? PasswordInput : BaseInput;

  return (
    <FieldWrapper>
      <Label htmlFor={name}>{label}</Label>
      <InputRow>
        <InputComponent
          id={name}
          type={inputType}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          {...register(name, rules)}
        />
        {isPassword && (
          <ToggleButton
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
          >
            {showPassword ? <EyeOffIcon size={17} /> : <EyeIcon size={17} />}
          </ToggleButton>
        )}
      </InputRow>
      {error?.message && <ErrorText role="alert">{error.message}</ErrorText>}
    </FieldWrapper>
  );
}
