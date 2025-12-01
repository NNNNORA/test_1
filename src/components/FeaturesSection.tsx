// src/components/FeaturesSection.jsx
import styled from 'styled-components';

const FeaturesContainer = styled.section`
  background-color: #f5f7fa;
  padding: 4rem 0;
  margin-top: 2rem;

  @media (max-width: 768px) {
    padding: 3rem 0;
  }

  @media (max-width: 480px) {
    padding: 2rem 0;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;

  @media (max-width: 768px) {
    padding: 0 15px;
  }

  @media (max-width: 480px) {
    padding: 0 10px;
  }
`;

const Title = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
  color: #333;
  font-weight: bold;
  line-height: 1.4;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }

  @media (max-width: 480px) {
    font-size: 1.3rem;
  }
`;

const FeaturesRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
`;

const FeatureElement = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  @media (max-width: 768px) {
    gap: 0.75rem;
  }
`;

const IconWrapper = styled.div`
  width: 60px;
  height: 60px;
  border: 2px solid #2d59ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2d59ff;
  font-size: 1.5rem;

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    font-size: 1.2rem;
  }

  @media (max-width: 480px) {
    width: 45px;
    height: 45px;
    font-size: 1rem;
  }
`;

const FeatureTitle = styled.p`
  font-size: 1.1rem;
  color: #333;
  text-align: center;
  font-weight: bold;
  line-height: 1.4;
  max-width: 200px;

  @media (max-width: 768px) {
    font-size: 1rem;
    max-width: 180px;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    max-width: 160px;
  }
`;

const Divider = styled.div`
  width: 2px;
  height: 80px;
  background: repeating-linear-gradient(
    to bottom,
    #2d59ff,
    #2d59ff 2px,
    transparent 2px,
    transparent 6px
  );
  margin: 0 1.5rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

export default function FeaturesSection() {
  const features = [
    {
      icon: "🧭",
      title: "пройти через неопределенность"
    },
    {
      icon: "👥",
      title: "сохранить себя и лучших людей в команде"
    },
    {
      icon: "🏆",
      title: "получить тот результат, ради которого начали перемены"
    }
  ];

  return (
    <FeaturesContainer>
      <ContentWrapper>
        <Title>
          Мы помогаем собственникам, первым лицам компаний и их командам пройти через изменения и неопределенность к новым целям.
        </Title>

        <FeaturesRow>
          {/* Иконка 1 */}
          <FeatureElement>
            <IconWrapper>{features[0].icon}</IconWrapper>
            <FeatureTitle>{features[0].title}</FeatureTitle>
          </FeatureElement>

          {/* Линия 1 */}
          <Divider />

          {/* Иконка 2 */}
          <FeatureElement>
            <IconWrapper>{features[1].icon}</IconWrapper>
            <FeatureTitle>{features[1].title}</FeatureTitle>
          </FeatureElement>

          {/* Линия 2 */}
          <Divider />

          {/* Иконка 3 */}
          <FeatureElement>
            <IconWrapper>{features[2].icon}</IconWrapper>
            <FeatureTitle>{features[2].title}</FeatureTitle>
          </FeatureElement>
        </FeaturesRow>
      </ContentWrapper>
    </FeaturesContainer>
  );
}