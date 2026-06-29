import type { ReactNode } from 'react';
import type { FieldType } from '../../config/types';
import { InputField } from '../fields/InputField';
import { PhoneField } from '../fields/PhoneField';
import { BirthdateField } from '../fields/BirthdateField';

/**
 * FieldType → 렌더할 컴포넌트 매핑
 *
 * 새 필드 추가 시 여기에만 등록하면 SignupForm은 수정 불필요.
 * TypeScript가 FieldType 유니온과 비교해 누락을 컴파일 타임에 감지.
 */
export const fieldRegistry: Record<FieldType, () => ReactNode> = {
  id: () => (
    <InputField
      name="id"
      label="아이디"
      placeholder="영문, 숫자, 밑줄 4~20자"
      autoComplete="username"
    />
  ),
  password: () => (
    <InputField
      name="password"
      label="비밀번호"
      type="password"
      placeholder="영문+숫자 8자 이상"
      autoComplete="new-password"
    />
  ),
  passwordConfirm: () => (
    <InputField
      name="passwordConfirm"
      label="비밀번호 확인"
      type="password"
      placeholder="비밀번호를 다시 입력해주세요"
      autoComplete="new-password"
    />
  ),
  phone: () => <PhoneField />,
  birthdate: () => <BirthdateField />,
};
