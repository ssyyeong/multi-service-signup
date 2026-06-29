import { useEffect } from 'react';
import styled from 'styled-components';
import { useForm, FormProvider } from 'react-hook-form';
import type { ServiceConfig } from '../../config/types';
import { useSignupStore } from './useSignupStore';
import type { SignupFormData } from './types';
import { fieldRegistry } from '../../components/fields/fieldRegistry';
import { TermsGroup } from '../../components/terms/TermsGroup';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const SectionTitle = styled.h2`
  font-size: 14px;
  font-weight: 700;
  color: #374151;
  margin-bottom: -2px;
`;

const SubmitButton = styled.button`
  width: 100%;
  height: 50px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  background: ${({ theme }) => theme.primary};
  transition: background 0.15s, opacity 0.15s;
  margin-top: 6px;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.primaryHover};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

interface SignupFormProps {
  config: ServiceConfig;
}

export function SignupForm({ config }: SignupFormProps) {
  const { phoneVerifyStatus, terms, initTerms } = useSignupStore();

  const methods = useForm<SignupFormData>({
    mode: 'onBlur',
    defaultValues: {
      id: '',
      password: '',
      passwordConfirm: '',
      phone: '',
      birthdate: '',
    },
  });

  const { handleSubmit, formState: { isValid } } = methods;

  useEffect(() => {
    initTerms(config.terms);
  }, [config.terms, initTerms]);

  const isPhoneVerified = phoneVerifyStatus === 'success';
  const requiredTermsChecked = config.terms
    .filter((t) => t.required)
    .every((t) => terms.find((ts) => ts.id === t.id)?.checked ?? false);

  const canSubmit = isValid && isPhoneVerified && requiredTermsChecked;

  const onSubmit = (data: SignupFormData) => {
    console.log('가입 데이터:', data);
    alert('회원가입이 완료되었습니다! (실제 처리 미구현)');
  };

  return (
    <FormProvider {...methods}>
      <Form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate>
        {/* fieldRegistry에서 컴포넌트를 꺼내 config 순서대로 렌더 */}
        {config.fields.map((fieldType) => {
          const renderFn = fieldRegistry[fieldType];
          return <div key={fieldType}>{renderFn()}</div>;
        })}

        <div>
          <SectionTitle>약관 동의</SectionTitle>
          <div style={{ marginTop: 10 }}>
            <TermsGroup termConfigs={config.terms} />
          </div>
        </div>

        <SubmitButton type="submit" disabled={!canSubmit}>
          가입하기
        </SubmitButton>
      </Form>
    </FormProvider>
  );
}
