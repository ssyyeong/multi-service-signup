import React, { useState } from 'react';
import styled from 'styled-components';
import { useSignupStore } from '../../features/signup/useSignupStore';
import type { TermConfig } from '../../config/types';

// ── Styled
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  border: 1.5px solid #E5E7EB;
  border-radius: 12px;
  overflow: hidden;
`;

const AllRow = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  background: ${({ theme }) => theme.primaryLight};
  cursor: pointer;
  font-size: 15px;
  font-weight: 700;
  color: #111827;
  border-bottom: 1.5px solid #E5E7EB;
`;

const TermRow = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 16px;
  gap: 10px;
  border-bottom: 1px solid #F3F4F6;

  &:last-child {
    border-bottom: none;
  }
`;

const TermLabel = styled.label`
  flex: 1;
  font-size: 14px;
  color: #374151;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const Badge = styled.span<{ $required: boolean }>`
  font-size: 11px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  background: ${({ $required, theme }) =>
    $required ? theme.primaryLight : '#F3F4F6'};
  color: ${({ $required, theme }) =>
    $required ? theme.primaryText : '#6B7280'};
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  accent-color: ${({ theme }) => theme.primary};
  cursor: pointer;
  flex-shrink: 0;
`;

const DetailButton = styled.button`
  font-size: 12px;
  color: #9CA3AF;
  text-decoration: underline;
  margin-left: auto;
  flex-shrink: 0;

  &:hover {
    color: #6B7280;
  }
`;

const DetailPanel = styled.div`
  padding: 12px 16px;
  background: #F9FAFB;
  font-size: 13px;
  color: #6B7280;
  line-height: 1.6;
  border-top: 1px solid #F3F4F6;
`;

interface TermsGroupProps {
  termConfigs: TermConfig[];
}

export function TermsGroup({ termConfigs }: TermsGroupProps) {
  const { terms, toggleTerm, toggleAll } = useSignupStore();
  const [openDetail, setOpenDetail] = useState<string | null>(null);

  const allChecked = terms.length > 0 && terms.every((t) => t.checked);
  const someChecked = terms.some((t) => t.checked);

  const handleToggleAll = () => {
    toggleAll(!allChecked);
  };

  const handleToggleDetail = (id: string) => {
    setOpenDetail((prev) => (prev === id ? null : id));
  };

  return (
    <Wrapper>
      <AllRow htmlFor="terms-all">
        <Checkbox
          id="terms-all"
          type="checkbox"
          checked={allChecked}
          ref={(el) => {
            if (el) el.indeterminate = someChecked && !allChecked;
          }}
          onChange={handleToggleAll}
        />
        전체 동의
      </AllRow>

      {termConfigs.map((termConfig) => {
        const termState = terms.find((t) => t.id === termConfig.id);
        const isChecked = termState?.checked ?? false;
        const isOpen = openDetail === termConfig.id;

        return (
          <React.Fragment key={termConfig.id}>
            <TermRow>
              <Checkbox
                id={`term-${termConfig.id}`}
                type="checkbox"
                checked={isChecked}
                onChange={() => toggleTerm(termConfig.id)}
              />
              <TermLabel htmlFor={`term-${termConfig.id}`}>
                <Badge $required={termConfig.required}>
                  {termConfig.required ? '필수' : '선택'}
                </Badge>
                {termConfig.label}
              </TermLabel>
              {termConfig.content && (
                <DetailButton
                  type="button"
                  onClick={() => handleToggleDetail(termConfig.id)}
                  aria-expanded={isOpen}
                  aria-controls={`term-detail-${termConfig.id}`}
                >
                  {isOpen ? '접기' : '보기'}
                </DetailButton>
              )}
            </TermRow>
            {isOpen && termConfig.content && (
              <DetailPanel
                id={`term-detail-${termConfig.id}`}
                role="region"
                aria-label={`${termConfig.label} 상세`}
              >
                {termConfig.content}
              </DetailPanel>
            )}
          </React.Fragment>
        );
      })}
    </Wrapper>
  );
}
