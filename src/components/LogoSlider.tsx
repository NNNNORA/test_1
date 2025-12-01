// src/components/ClientLogosSection.jsx
import styled from 'styled-components';

const Section = styled.section`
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

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;

  @media (max-width: 768px) {
    padding: 0 15px;
  }

  @media (max-width: 480px) {
    padding: 0 10px;
  }
`;

const Title = styled.h2`
  font-size: 1.8rem;
  margin-bottom: 2rem;
  color: #333;
  text-align: center;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }

  @media (max-width: 480px) {
    font-size: 1.3rem;
  }
`;

const LogosSlider = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-around;
  width: max-content;
  animation: scroll 20s linear infinite;

  &:hover {
    animation-play-state: paused;
  }

  @keyframes scroll {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }

  @media (max-width: 768px) {
    animation-duration: 15s;
  }

  @media (max-width: 480px) {
    animation-duration: 12s;
  }
`;

const LogoItem = styled.div`
  width: 180px;
  height: 100px;
  margin: 0 20px;
  background: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);

  img {
    max-width: 140px;
    max-height: 60px;
    object-fit: contain;
  }

  @media (max-width: 768px) {
    width: 140px;
    height: 80px;
    margin: 0 15px;

    img {
      max-width: 100px;
      max-height: 50px;
    }
  }

  @media (max-width: 480px) {
    width: 120px;
    height: 60px;
    margin: 0 10px;

    img {
      max-width: 80px;
      max-height: 40px;
    }
  }
`;

const StatsRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;

  @media (max-width: 768px) {
    gap: 0.75rem;
  }
`;

const StatIcon = styled.div`
  width: 50px;
  height: 50px;
  background: #e6f0ff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #2d59ff;
  font-size: 1.2rem;

  @media (max-width: 768px) {
    width: 45px;
    height: 45px;
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    width: 40px;
    height: 40px;
    font-size: 0.9rem;
  }
`;

const StatTitle = styled.p`
  font-size: 1rem;
  color: #333;
  text-align: center;
  font-weight: bold;
  line-height: 1.4;
  max-width: 200px;

  @media (max-width: 768px) {
    font-size: 0.9rem;
    max-width: 180px;
  }

  @media (max-width: 480px) {
    font-size: 0.85rem;
    max-width: 160px;
  }
`;

const StatDesc = styled.p`
  font-size: 0.9rem;
  color: #666;
  text-align: center;
  line-height: 1.4;
  max-width: 200px;

  @media (max-width: 768px) {
    font-size: 0.85rem;
    max-width: 180px;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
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

export default function ClientLogosSection() {
  // Логотипы — можно заменить на реальные URL позже
  const logos = [
    { id: 1, src: "dns-logo.png", alt: "DNS" },
    { id: 2, src: "2gis-logo.png", alt: "2ГИС" },
    { id: 3, src: "volkswagen-logo.png", alt: "Volkswagen" },
    { id: 4, src: "megafon-vertical-logo.png", alt: "МегаФон" },
    { id: 5, src: "yandex-logo-rus.png", alt: "Яндекс" },
    { id: 6, src: "kamaz-logo.png", alt: "Камаз" },
    { id: 7, src: "praf.png", alt: "Правительство Москвы" },
    { id: 8, src: "cber.png", alt: "СБЕР" },
    { id: 9, src: "mail.png", alt: "mail.ru group" },
    { id: 10, src: "rost.png", alt: "Ростелеком" }
  ];

  const stats = [
    {
      icon: "✅",
      title: "Более 6000",
      desc: "диалоговых командных сессий и фокус-групп."
    },
    {
      icon: "✅",
      title: "Более 300 внутренних",
      desc: "лидерских конференций и сообществ"
    },
    {
      icon: "✅",
      title: "260 управленцев",
      desc: "прошли обучение."
    }
  ];

  return (
    <Section>
      <Container>
        <Title>С 2012 года нам доверяют</Title>

        {/* Блок с логотипами */}
        <LogosSlider>
          {[...logos, ...logos].map((logo, index) => (
            <LogoItem key={`${logo.id}-${index}`}>
              <img src={logo.src} alt={logo.alt} />
            </LogoItem>
          ))}
        </LogosSlider>

        {/* Блок со статистикой */}
        <StatsRow>
          {stats.map((stat, i) => (
            <>
              <StatItem key={i}>
                <StatIcon>{stat.icon}</StatIcon>
                <StatTitle>{stat.title}</StatTitle>
                <StatDesc>{stat.desc}</StatDesc>
              </StatItem>
              {i < stats.length - 1 && <Divider />}
            </>
          ))}
        </StatsRow>
      </Container>
    </Section>
  );
}