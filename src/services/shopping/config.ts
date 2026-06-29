import type { ServiceConfig } from '../../config/types';

export const shoppingConfig: ServiceConfig = {
  serviceId: 'shopping',
  title: '쇼핑 멤버십 가입',
  description: '회원 전용 혜택과 특가를 누리세요.',
  bannerImage: '/assets/shopping-banner.svg',
  theme: 'orange',
  fields: ['id', 'password', 'passwordConfirm', 'birthdate', 'phone'],
  terms: [
    {
      id: 'service',
      label: '서비스 이용약관 동의',
      required: true,
      content: '쇼핑 멤버십 서비스 이용약관 내용입니다.',
    },
    {
      id: 'privacy',
      label: '개인정보 수집 및 이용 동의',
      required: true,
      content: '개인정보 수집 및 이용에 관한 내용입니다.',
    },
    {
      id: 'age',
      label: '만 14세 이상입니다',
      required: true,
      content: '만 14세 이상 회원만 가입 가능합니다.',
    },
    {
      id: 'marketing',
      label: '마케팅 수신 동의 (이메일, SMS)',
      required: false,
      content: '마케팅 정보 수신에 관한 내용입니다.',
    },
  ],
};
