import type { ServiceConfig } from '../../config/types';

export const communityConfig: ServiceConfig = {
  serviceId: 'community',
  title: '커뮤니티 회원가입',
  description: '함께 이야기 나누는 공간, 지금 시작하세요.',
  bannerImage: '/assets/community-banner.svg',
  theme: 'purple',
  fields: ['id', 'password', 'passwordConfirm', 'phone'],
  terms: [
    {
      id: 'service',
      label: '서비스 이용약관 동의',
      required: true,
      content: '커뮤니티 서비스 이용약관 내용입니다.',
    },
    {
      id: 'privacy',
      label: '개인정보 수집 및 이용 동의',
      required: true,
      content: '개인정보 수집 및 이용에 관한 내용입니다.',
    },
  ],
};
