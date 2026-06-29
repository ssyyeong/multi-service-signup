import { create } from 'zustand';
import type { FieldType, TermConfig } from '../../config/types';

// ─────────────────────────────────────────────
// 타입 정의
// ─────────────────────────────────────────────
export type PhoneVerifyStatus =
  | 'idle'       // 초기 상태
  | 'pending'    // 인증번호 입력 대기 (타이머 진행 중)
  | 'verifying'  // API 요청 중
  | 'success'    // 인증 성공
  | 'expired'    // 타이머 만료
  | 'failed';    // 인증 실패 (코드 불일치)

export interface TermState {
  id: string;
  checked: boolean;
}

export interface SignupFormValues {
  id: string;
  password: string;
  passwordConfirm: string;
  phone: string;
  birthdate: string;
}

interface SignupState {
  // 폼 필드값
  formValues: SignupFormValues;

  // 휴대폰 인증
  phoneVerifyStatus: PhoneVerifyStatus;
  verifyCode: string;
  verifyErrorMessage: string;
  timerSeconds: number;

  // 약관
  terms: TermState[];

  // actions
  setFormValue: (field: keyof SignupFormValues, value: string) => void;
  setVerifyCode: (code: string) => void;
  setPhoneVerifyStatus: (status: PhoneVerifyStatus) => void;
  setVerifyErrorMessage: (msg: string) => void;
  setTimerSeconds: (seconds: number) => void;
  decrementTimer: () => void;

  initTerms: (termConfigs: TermConfig[]) => void;
  toggleTerm: (id: string) => void;
  toggleAll: (checked: boolean) => void;

  reset: (fields: FieldType[]) => void;
}

// ─────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────
export const useSignupStore = create<SignupState>((set) => ({
  formValues: {
    id: '',
    password: '',
    passwordConfirm: '',
    phone: '',
    birthdate: '',
  },

  phoneVerifyStatus: 'idle',
  verifyCode: '',
  verifyErrorMessage: '',
  timerSeconds: 180,

  terms: [],

  // ── 폼 필드
  setFormValue: (field, value) =>
    set((s) => ({ formValues: { ...s.formValues, [field]: value } })),

  // ── 인증 관련
  setVerifyCode: (code) => set({ verifyCode: code }),
  setPhoneVerifyStatus: (status) => set({ phoneVerifyStatus: status }),
  setVerifyErrorMessage: (msg) => set({ verifyErrorMessage: msg }),
  setTimerSeconds: (seconds) => set({ timerSeconds: seconds }),
  decrementTimer: () =>
    set((s) => ({ timerSeconds: Math.max(0, s.timerSeconds - 1) })),

  // ── 약관
  initTerms: (termConfigs) =>
    set({
      terms: termConfigs.map((t) => ({ id: t.id, checked: false })),
    }),

  toggleTerm: (id) =>
    set((s) => ({
      terms: s.terms.map((t) =>
        t.id === id ? { ...t, checked: !t.checked } : t
      ),
    })),

  toggleAll: (checked) =>
    set((s) => ({
      terms: s.terms.map((t) => ({ ...t, checked })),
    })),

  // ── 리셋
  reset: () =>
    set({
      formValues: {
        id: '',
        password: '',
        passwordConfirm: '',
        phone: '',
        birthdate: '',
      },
      phoneVerifyStatus: 'idle',
      verifyCode: '',
      verifyErrorMessage: '',
      timerSeconds: 180,
      terms: [],
    }),
}));
