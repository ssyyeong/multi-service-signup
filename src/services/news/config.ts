import type { ServiceConfig } from '../../config/types';

export const newsConfig: ServiceConfig = {
  serviceId: 'news',
  title: '뉴스레터 구독 신청',
  description: '매일 아침, 중요한 뉴스를 먼저 받아보세요.',
  bannerImage: '/assets/news-banner.svg',
  theme: 'green',
  fields: ['phone', 'password', 'passwordConfirm'],
  terms: [
    {
      id: 'service',
      label: '서비스 이용약관 동의',
      required: true,
      content: '뉴스 구독 서비스 이용약관 내용입니다.',
    },
    {
      id: 'privacy',
      label: '개인정보 수집 및 이용 동의',
      required: true,
      content: '개인정보 수집 및 이용에 관한 내용입니다.',
    },
    {
      id: 'marketing',
      label: '마케팅 수신 동의 (이메일, SMS)',
      required: false,
      content: '마케팅 정보 수신에 관한 내용입니다.',
    },
  ],
};
