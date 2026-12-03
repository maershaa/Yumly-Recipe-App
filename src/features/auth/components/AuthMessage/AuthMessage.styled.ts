import styled from 'styled-components';

export const AuthMessageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;

  padding: 60px 20px;
  margin: 0 auto;
  text-align: center;
  width: 100%;
  max-width: 740px;

  @media (min-width: ${({ theme }) => theme.breakpoints.desktop}) {
    gap: 24px;
    max-width: 800px;
  }

  .icon-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 84px;
    height: 84px;
    margin-bottom: 8px;

    background-color: ${({ theme }) => theme.colors.surface};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.radii.rounded};

    svg {
      color: ${({ theme }) => theme.colors.accent};
      opacity: 0.6;
    }
  }

  h1 {
    margin: 0 0 8px;
    font-size: 2rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  }

  h2 {
    max-width: 650px;

    font-size: 1.35rem;
    font-weight: 600;
    line-height: 1.5;

    color: ${({ theme }) => theme.colors.accent};
  }

  p {
    max-width: 620px;
    margin: 0;

    font-size: 1rem;
    line-height: 1.7;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  .spam-message {
    font-size: 0.9rem;

    span {
      font-weight: 700;
      color: ${({ theme }) => theme.colors.textPrimary};
    }
  }
`;
