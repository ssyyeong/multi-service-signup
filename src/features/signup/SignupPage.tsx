import styled from 'styled-components';
import type { ServiceConfig } from '../../config/types';
import { SignupForm } from './SignupForm';
import { Banner } from '../../components/layout/Banner';

const PageWrapper = styled.div`
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 24px 16px 48px;
  background: #F3F4F6;
`;

const Card = styled.main`
  width: 100%;
  max-width: 460px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.07);
  padding: 24px 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media (max-width: 500px) {
    border-radius: 0;
    box-shadow: none;
    padding: 20px 16px 28px;
    min-height: 100dvh;
  }
`;

const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Title = styled.h1`
  font-size: 20px;
  font-weight: 800;
  color: #111827;
  letter-spacing: -0.3px;
`;

const Description = styled.p`
  font-size: 13px;
  color: #6B7280;
  line-height: 1.5;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #F3F4F6;
  margin: 0;
`;

interface SignupPageProps {
  config: ServiceConfig;
}

export function SignupPage({ config }: SignupPageProps) {
  return (
    <PageWrapper>
      <Card>
        <Header>
          <Banner image={config.bannerImage} alt={`${config.title} 배너`} />
          <Title>{config.title}</Title>
          <Description>{config.description}</Description>
        </Header>
        <Divider />
        <SignupForm config={config} />
      </Card>
    </PageWrapper>
  );
}
