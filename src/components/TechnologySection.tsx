
import styled from 'styled-components';

const TechnologyContainer = styled.section`
  background-color: #2d59ff;
  padding: 4rem 0;
  color: white;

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
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding: 0 15px;
  }

  @media (max-width: 480px) {
    padding: 0 10px;
  }
`;

const SectionTitle = styled.h2`
  grid-column: 1 / -1;
  text-align: center;
  font-size: 2rem;
  margin-bottom: 1.5rem;
  color: white;

  @media (max-width: 768px) {
    font-size: 1.7rem;
  }

  @media (max-width: 480px) {
    font-size: 1.4rem;
  }
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  height: 100%;

  @media (max-width: 768px) {
    padding: 1.25rem;
  }

  @media (max-width: 480px) {
    padding: 1rem;
  }
`;

const CardTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 0.3rem;
  font-weight: 600;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;

const CardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`;

const CardImageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
  margin-bottom: 1.25rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const CardImage = styled.div`
  border-radius: 0px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 810 / 1200; /* Соотношение сторон 810x1200 */

  img {
    width: 100%;
    height: 100%;
    object-fit: contain; /* Важно: изображение отображается полностью без обрезки */
    display: block;
  }

  @media (max-width: 768px) {
    aspect-ratio: 810 / 1200;
  }
`;

const List = styled.ul`
  list-style: none;
  padding-left: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  li {
    position: relative;
    padding-left: 1.2rem;
    font-size: 0.9rem;
    line-height: 1.3;

    &::before {
      content: "•";
      position: absolute;
      left: 0;
      font-size: 1.5rem;
      color: #fff;
    }

    @media (max-width: 768px) {
      font-size: 0.85rem;
    }

    @media (max-width: 480px) {
      font-size: 0.8rem;
    }
  }
`;

const CommunityCard = styled(Card)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 1.5rem;
  padding: 1.75rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }

  img {
    width: 100%;
    height: auto;
    border-radius: 12px;
    max-height: 250px;
    object-fit: cover;
  }
`;

const AIAssistantCard = styled(Card)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 1.5rem;
  padding: 1.75rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }

  img {
    width: 100%;
    max-width: 220px;
    height: auto;
    border-radius: 12px;
  }
`;

const GameCard = styled(Card)`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  height: auto;
  padding: 1.25rem;

  h4 {
    font-size: 1.1rem;
    margin-bottom: 0.3rem;
    font-weight: 600;
  }

  p {
    font-size: 1rem;
    font-weight: bold;
  }
`;

export default function TechnologySection() {
  const cardImages = [
    'win.png',
    'win1.png',
    'win2.png',
    'win3.png',
    'win4.png',
    'win5.png',
    'win6.png',
    'win7.png'
  ];

  return (
    <TechnologyContainer>
      <Container>
        <SectionTitle>Что внутри технологии?</SectionTitle>

        {/* Набор карт - занимает 2 строки */}
        <Card style={{ gridRow: 'span 2' }}>
          <CardTitle>Набор карт "Побеждаем командой" и сценарии проведения диалоговых командных сессий</CardTitle>
          <CardImageGrid>
            {cardImages.map((image, index) => (
              <CardImage key={index}>
                <img 
                  src={image} 
                  alt={`Карта ${index + 1}`} 
                />
              </CardImage>
            ))}
          </CardImageGrid>
          <CardContent>
            <List>
              <li>выявить и описать проблемы, о которых обычно принято умалчивать</li>
              <li>справиться с противоречиями и преодолеть кризис в команде</li>
              <li>сформировать качественные горизонтальные связи, командную ответственность и "Мы-мышление"</li>
            </List>
          </CardContent>
        </Card>

        {/* ИИ-ассистент с изображением справа */}
        <AIAssistantCard>
          <div>
            <CardTitle>ИИ-ассистент для команд
- диагностика вовлеченности 
и готовности к изменениям
</CardTitle>
            <CardContent>
              <List>
                <li>диагностика вовлеченности и готовности к изменениям</li>
                <li>оценить потенциал команды</li>
                <li>определить точки напряжения и сопротивления</li>
                <li>мгновенная аналитика и рекомендации для команды, руководителя, а также для HR и собственника</li>
              </List>
            </CardContent>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img 
              src="phone.png" 
              alt="ИИ-ассистент" 
            />
          </div>
        </AIAssistantCard>

        {/* Бизнес-игра */}
        <GameCard style={{ gridColumn: '2' }}>
          <h4>Бизнес-игра "Побеждаем командой"</h4>
          <p>В разработке!</p>
        </GameCard>

        {/* Сообщество выпускников */}
        <CommunityCard style={{ gridColumn: 'span 2' }}>
          <div>
            <CardTitle>Сообщество выпускников и студентов</CardTitle>
            <CardContent>
              <List>
                <li>поддерживающая среда</li>
                <li>база знаний</li>
                <li>доступ к экспертам в узких нишах</li>
                <li>обмен опытом, разбор кейсов, расширение насмотренности</li>
              </List>
            </CardContent>
          </div>
          <img 
            src="group5.png" 
            alt="Сообщество выпускников" 
          />
        </CommunityCard>
      </Container>
    </TechnologyContainer>
  );
}