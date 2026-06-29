import type { FieldType } from '../../config/types';

// RHF에서 사용하는 전체 폼 데이터 타입
export interface SignupFormData {
  id: string;
  password: string;
  passwordConfirm: string;
  phone: string;
  birthdate: string;
}

// 필드별 validation rules (RHF RegisterOptions 형태)
export const fieldValidations: Record<
  FieldType,
  (getValues?: () => SignupFormData) => object
> = {
  id: () => ({
    required: '아이디를 입력해주세요.',
    minLength: { value: 4, message: '아이디는 4자 이상이어야 합니다.' },
    maxLength: { value: 20, message: '아이디는 20자 이하여야 합니다.' },
    pattern: {
      value: /^[a-zA-Z0-9_]+$/,
      message: '영문, 숫자, 밑줄(_)만 사용 가능합니다.',
    },
  }),

  password: () => ({
    required: '비밀번호를 입력해주세요.',
    minLength: { value: 8, message: '비밀번호는 8자 이상이어야 합니다.' },
    pattern: {
      value: /^(?=.*[A-Za-z])(?=.*\d).+$/,
      message: '영문과 숫자를 모두 포함해야 합니다.',
    },
  }),

  passwordConfirm: (getValues) => ({
    required: '비밀번호 확인을 입력해주세요.',
    validate: (value: string) => {
      if (!getValues) return true;
      return (
        value === getValues().password || '비밀번호가 일치하지 않습니다.'
      );
    },
  }),

  phone: () => ({
    required: '휴대폰 번호를 입력해주세요.',
    pattern: {
      value: /^01[0-9]{8,9}$/,
      message: '올바른 휴대폰 번호를 입력해주세요. (예: 01012345678)',
    },
  }),

  birthdate: () => ({
    required: '생년월일을 입력해주세요.',
    pattern: {
      value: /^\d{8}$/,
      message: '8자리 숫자로 입력해주세요. (예: 19900101)',
    },
    validate: (value: string) => {
      const year = parseInt(value.slice(0, 4), 10);
      const month = parseInt(value.slice(4, 6), 10);
      const day = parseInt(value.slice(6, 8), 10);
      const date = new Date(year, month - 1, day);
      const isValid =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;
      if (!isValid) return '올바른 날짜를 입력해주세요.';
      if (year < 1900 || year > new Date().getFullYear())
        return '올바른 연도를 입력해주세요.';
      return true;
    },
  }),
};
