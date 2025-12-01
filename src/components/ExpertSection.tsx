import React from "react";
import styled from "styled-components";

const PageWrapper = styled.div`
  background: #e8f0ff;
  padding: 3rem 0;
  font-family: 'Inter', sans-serif;
`;


const ExpertBlock = styled.div`
  background: #2563eb;
  color: white;
  max-width: 1100px;
  margin: 0 auto;
  padding: 3rem;
  border-radius: 20px;
  display: flex;
  gap: 2.5rem;
  position: relative;
  overflow: visible; /* позволяет фото выходить за рамки */
`;

const ExpertImage = styled.img`
  width: 265px;
  border-radius: 15px;
  position: absolute;
  left: 3rem;
  bottom: -60px; 
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
`;

const ExpertText = styled.div`
  font-size: 1.25rem; 
  line-height: 1.6;
  margin-left: 340px; 
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const ExpertName = styled.h3`
  margin-top: 2rem; 
  font-size: 1.6rem;
  font-weight: 600;
`;

const ExpertSubtitle = styled.p`
  opacity: 0.9;
  font-size: 1.1rem;
  margin-top: 0.6rem;
`;

const InfoBlock = styled.div`
  background: white;
  max-width: 11000px;
  margin: 3rem auto;
  padding: 3rem;
  border-radius: 25px;
  box-shadow: 0 0 25px rgba(0,0,0,0.05);
`;

const InfoTitle = styled.h2`
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.3;
  margin-top: 3rem;
`;

const Highlight = styled.span`
  color: #2563eb;
`;

const List = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Item = styled.div`
  display: grid;
  grid-template-columns: 60px 1fr;
  align-items: flex-start;
  gap: 1rem;
`;

const Number = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #2563eb;
`;

const ItemTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: 600;
`;

const ItemText = styled.p`
  margin-top: 0.4rem;
  font-size: 1rem;
  opacity: 0.8;
`;

export default function FullPage() {
  const steps = [
    {
      title: "Постановка целей и KPI-навигация",
      text: "Где вы и куда дальше? Особенности переходов: первого. В чём застряли?",
    },
    {
      title: "Оценка рисков и шансов на успех",
      text: "Диагностика потенциальных изменений и точек напряжения, выявление слепых пятен: аспекты по психологии.",
    },
    {
      title: "Создание дорожной карты",
      text: "Главный инструмент и фактическому управлению изменениями.",
    },
    {
      title: "Человеческий фактор и вовлечённость",
      text: "На кого опираться? О чем договориться? Как увидеть и избежать сопротивления, взяться за создание внутреннего сообщества лидеров изменений?",
    },
    {
      title: "Основные знания",
      text: "Чек-листы и материалы: разбор кейсов и новых инструментов, которые можно сразу применять.",
    },
    {
      title: "Работа в мини-группах",
      text: "Обсуждение практических кейсов, применение новых инструментов на реальных рабочих проектах.",
    },
    {
      title: "Консультация с трекерами",
      text: "Свежий взгляд внешнего специалиста помогает увидеть новые решения и точки роста.",
    },
    {
      title: "Эмоциональная связь",
      text: "Умение в сложный момент держать устойчивость, неторопливость, взаимную поддержку.",
    },
  ];

  return (
    <PageWrapper>
      <ExpertBlock>
        <ExpertImage src="expert.png" alt="expert" />
        <ExpertText>
          <p>
            “Управления изменениями - это отдельная область знаний. Не то же самое, что управление проектами или операционное управление. Это своего рода ‘буферная зона’, в которой требуется особый сет навыков и компетенций для достижения успеха”.
          </p>

          <div>
            <ExpertName>Татьяна Чухутина</ExpertName>
            <ExpertSubtitle>автор методики и основатель проекта #ПобеждаемКомандой.</ExpertSubtitle>
          </div>
        </ExpertText>
      </ExpertBlock>

      <InfoBlock>
        <InfoTitle>
          Вы проходите путь через перемены за руку <br />
          с <Highlight>экспертами-практиками</Highlight>
        </InfoTitle>

        <List>
          {steps.map((step, index) => (
            <Item key={index}>
              <Number>{String(index + 1).padStart(2, "0")}</Number>
              <div>
                <ItemTitle>{step.title}</ItemTitle>
                <ItemText>{step.text}</ItemText>
              </div>
            </Item>
          ))}
        </List>
      </InfoBlock>
    </PageWrapper>
  );
}
