import React from 'react';
import styled from 'styled-components';

const BannerWrapper = styled.div`
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: ${({ theme }) => theme.primaryLight};
  border: 1.5px solid ${({ theme }) => theme.primaryBorder};
  aspect-ratio: 3 / 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BannerImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const BannerFallback = styled.div`
  font-size: 48px;
  opacity: 0.4;
`;

interface BannerProps {
  image: string;
  alt: string;
}

export function Banner({ image, alt }: BannerProps) {
  const [error, setError] = React.useState(false);

  return (
    <BannerWrapper>
      {!error ? (
        <BannerImage
          src={image}
          alt={alt}
          onError={() => setError(true)}
        />
      ) : (
        <BannerFallback aria-hidden>🖼️</BannerFallback>
      )}
    </BannerWrapper>
  );
}
