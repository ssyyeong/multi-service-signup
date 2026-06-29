import { useEffect, useRef, useCallback } from 'react';
import { useSignupStore } from './useSignupStore';

interface VerifyResponse {
  verified?: boolean;
  reason?: string;
  error?: string;
}

export function usePhoneVerify() {
  const {
    phoneVerifyStatus,
    verifyCode,
    timerSeconds,
    verifyErrorMessage,
    setPhoneVerifyStatus,
    setVerifyCode,
    setVerifyErrorMessage,
    setTimerSeconds,
    decrementTimer,
  } = useSignupStore();

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const phoneRef = useRef<string>('');

  // 타이머 정리
  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // 인증번호 받기 클릭
  const requestCode = useCallback(
    (phone: string) => {
      phoneRef.current = phone;
      clearTimer();
      setTimerSeconds(180);
      setVerifyCode('');
      setVerifyErrorMessage('');
      setPhoneVerifyStatus('pending');

      // 타이머 시작
      timerRef.current = setInterval(() => {
        decrementTimer();
      }, 1000);
    },
    [clearTimer, setTimerSeconds, setVerifyCode, setVerifyErrorMessage, setPhoneVerifyStatus, decrementTimer]
  );

  // timerSeconds가 0이 되면 만료 처리
  useEffect(() => {
    if (phoneVerifyStatus === 'pending' && timerSeconds === 0) {
      clearTimer();
      setPhoneVerifyStatus('expired');
    }
  }, [timerSeconds, phoneVerifyStatus, clearTimer, setPhoneVerifyStatus]);

  // 언마운트 시 타이머 정리
  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  // 인증번호 확인 API 호출
  const verifyCode_ = useCallback(async () => {
    if (phoneVerifyStatus !== 'pending') return;
    if (!verifyCode.trim()) return;

    setPhoneVerifyStatus('verifying');
    setVerifyErrorMessage('');

    try {
      const res = await fetch('/api/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mobile: phoneRef.current,
          code: verifyCode,
        }),
      });

      const data: VerifyResponse = await res.json() as VerifyResponse;

      if (!res.ok) {
        // HTTP 500 → 일시적 오류
        setVerifyErrorMessage('일시적 오류가 발생했습니다. 다시 시도해주세요.');
        setPhoneVerifyStatus('pending');
        return;
      }

      if (data.verified) {
        clearTimer();
        setPhoneVerifyStatus('success');
      } else {
        setVerifyErrorMessage('인증번호가 일치하지 않습니다. 다시 확인해주세요.');
        setPhoneVerifyStatus('pending');
      }
    } catch {
      setVerifyErrorMessage('네트워크 오류가 발생했습니다. 다시 시도해주세요.');
      setPhoneVerifyStatus('pending');
    }
  }, [phoneVerifyStatus, verifyCode, clearTimer, setPhoneVerifyStatus, setVerifyErrorMessage]);

  // mm:ss 포맷
  const formattedTime = `${String(Math.floor(timerSeconds / 60)).padStart(2, '0')}:${String(timerSeconds % 60).padStart(2, '0')}`;

  return {
    phoneVerifyStatus,
    verifyCode,
    verifyErrorMessage,
    formattedTime,
    timerSeconds,
    setVerifyCode,
    requestCode,
    submitVerify: verifyCode_,
  };
}
