// ─────────────────────────────────────────────
// 필드 타입
// ─────────────────────────────────────────────
export type FieldType =
  | 'id'
  | 'password'
  | 'passwordConfirm'
  | 'phone'
  | 'birthdate';

// ─────────────────────────────────────────────
// 약관 정의
// ─────────────────────────────────────────────
export interface TermConfig {
  id: string;
  label: string;
  required: boolean;
  /** 약관 상세 내용 (선택) */
  content?: string;
}

// ─────────────────────────────────────────────
// 테마
// ─────────────────────────────────────────────
export type ThemeVariant = 'purple' | 'green' | 'orange';

// ─────────────────────────────────────────────
// 서비스 Config - 새 서비스 추가 시 이것만 작성
// ─────────────────────────────────────────────
export interface ServiceConfig {
  serviceId: string;
  title: string;
  description: string;
  bannerImage: string;
  theme: ThemeVariant;
  /** 필드 렌더 순서 */
  fields: FieldType[];
  terms: TermConfig[];
}
