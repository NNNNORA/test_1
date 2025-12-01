import React from "react";
import styled from 'styled-components';

const HeroContainer = styled.section`
  background-color: #e8f0ff;
  padding: 4rem 0;
  text-align: center;
`;

const HeroCard = styled.div`
  background: #2563eb;
  color: white;
  padding: 5rem 3rem; 
  border-radius: 30px; 
  max-width: 1300px; 
  margin: 0 auto;
  position: relative;
`;

const Title = styled.h1`
  font-size: 3.5rem; /* больше */
  font-weight: 700;
  margin-bottom: 1.5rem;
`;

const Subtitle = styled.p`
  font-size: 1.5rem; /* больше */
  opacity: 0.95;
  margin-bottom: 1rem;
`;

const Card = styled.div`
  background: white;
  color: #2563eb;
  padding: 1.5rem 2rem;
  border-radius: 1rem;
  width: 420px;
  position: absolute;
  left: 50%;
  bottom: -40px;
  transform: translateX(-50%);
  box-shadow: 0 0.5rem 1.5rem rgba(0, 0, 0, 0.15);
  z-index: 3;
  text-align: center;

  h3 {
    font-size: 1rem;
    line-height: 1.5;
  }

  button {
    background: #2563eb;
    color: white;
    padding: 0.6rem 1rem;
    border-radius: 0.5rem;
    font-weight: 600;
    margin-top: 1rem;
    transition: 0.3s;
  }
`;

const PhoneImage = styled.img`
  position: absolute;
  right: 26%;
  top: 80%;
  width: 150px;
  transform: translateY(-0%) rotate(10deg);
  z-index: 1;
`;

export default function HeroSection() {
  return (
    <HeroContainer>
      <HeroCard>
        <Title>#ПобеждаемКомандой</Title>
        <Subtitle>Образовательная программа | ИИ-ассистент | Сообщество</Subtitle>

        <Card>
          <h3>Технология создания вовлеченных команд и внедрения изменений</h3>
          <button>Получить консультацию</button>
        </Card>

        <PhoneImage src="/phone.png" alt="phone" />
      </HeroCard>
    </HeroContainer>
  );
}
