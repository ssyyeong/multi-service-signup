
import styled from 'styled-components';
import { useFormContext } from 'react-hook-form';
import { BaseInput, FieldWrapper, Label, ErrorText } from '../common/inputs';
import { usePhoneVerify } from '../../features/signup/usePhoneVerify';
import { fieldValidations, type SignupFormData } from '../../features/signup/types';

// ── Styled
const Row = styled.div`
  display: flex;
  gap: 8px;
`;

const PhoneInput = styled(BaseInput)`
  flex: 1;
`;

const ActionButton = styled.button<{ $variant?: 'primary' | 'default' }>`
  flex-shrink: 0;
  height: 48px;
  padding: 0 16px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  transition: background 0.15s, opacity 0.15s;

  ${({ $variant, theme }) =>
    $variant === 'primary'
      ? `
        background: ${theme.primary};
        color: #fff;
        &:hover:not(:disabled) { background: ${theme.primaryHover}; }
        &:disabled { opacity: 0.45; cursor: not-allowed; }
      `
      : `
        background: #F3F4F6;
        color: #374151;
        border: 1.5px solid #D1D5DB;
        &:hover:not(:disabled) { background: #E5E7EB; }
        &:disabled { opacity: 0.45; cursor: not-allowed; }
      `}
`;

const CodeRow = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const CodeInput = styled(BaseInput)`
  flex: 1;
  letter-spacing: 2px;
`;

const TimerBadge = styled.span<{ $expired: boolean }>`
  font-size: 14px;
  font-weight: 600;
  color: ${({ $expired }) => ($expired ? '#EF4444' : '#6B7280')};
  min-width: 44px;
  text-align: center;
`;

const SuccessBadge = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #059669;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const StatusText = styled.span<{ $isError?: boolean }>`
  font-size: 13px;
  color: ${({ $isError }) => ($isError ? '#EF4444' : '#059669')};
  min-height: 18px;
`;

export function PhoneField() {
  const {
    register,
    getValues,
    formState: { errors },
  } = useFormContext<SignupFormData>();

  const phoneRules = fieldValidations['phone']();

  const {
    phoneVerifyStatus,
    verifyCode,
    verifyErrorMessage,
    formattedTime,
    setVerifyCode,
    requestCode,
    submitVerify,
  } = usePhoneVerify();

  const isSuccess = phoneVerifyStatus === 'success';
  const isPending = phoneVerifyStatus === 'pending';
  const isExpired = phoneVerifyStatus === 'expired';
  const isVerifying = phoneVerifyStatus === 'verifying';
  const showCodeInput = isPending || isVerifying || isExpired;

  const handleRequestCode = () => {
    const phone = getValues('phone');
    if (!phone) return;
    requestCode(phone);
  };

  return (
    <FieldWrapper>
      <Label>휴대폰 인증</Label>

      {/* 전화번호 입력 + 인증번호 받기 */}
      <Row>
        <PhoneInput
          type="tel"
          placeholder="01012345678"
          autoComplete="tel"
          disabled={isSuccess}
          aria-invalid={!!errors.phone}
          {...register('phone', phoneRules)}
        />
        <ActionButton
          type="button"
          $variant="primary"
          onClick={handleRequestCode}
          disabled={isSuccess || isVerifying}
        >
          {isExpired ? '재전송' : isPending ? '재전송' : '인증번호 받기'}
        </ActionButton>
      </Row>
      <ErrorText role="alert">{errors.phone?.message ?? ''}</ErrorText>

      {/* 인증번호 입력 */}
      {showCodeInput && (
        <CodeRow>
          <CodeInput
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="인증번호 6자리"
            value={verifyCode}
            onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, ''))}
            disabled={isExpired || isVerifying}
            aria-label="인증번호 입력"
          />
          {isPending || isVerifying ? (
            <TimerBadge $expired={false}>{formattedTime}</TimerBadge>
          ) : (
            <TimerBadge $expired={true}>만료</TimerBadge>
          )}
          <ActionButton
            type="button"
            $variant="primary"
            onClick={() => void submitVerify()}
            disabled={isExpired || isVerifying || verifyCode.length !== 6}
          >
            {isVerifying ? '확인 중...' : '확인'}
          </ActionButton>
        </CodeRow>
      )}

      {/* 상태 메시지 */}
      {isSuccess && (
        <SuccessBadge aria-live="polite">✓ 인증이 완료되었습니다.</SuccessBadge>
      )}
      {isExpired && (
        <StatusText $isError aria-live="polite">
          인증 시간이 만료되었습니다. 인증번호를 다시 받아주세요.
        </StatusText>
      )}
      {verifyErrorMessage && !isSuccess && (
        <StatusText $isError aria-live="polite">
          {verifyErrorMessage}
        </StatusText>
      )}
    </FieldWrapper>
  );
}
