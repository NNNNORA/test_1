// src/components/ProgramSection.jsx
import styled from 'styled-components';

const ProgramContainer = styled.section`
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
  font-size: 2rem;
  margin-bottom: 0.5rem;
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

const Subtitle = styled.p`
  font-size: 1.1rem;
  margin-bottom: 2rem;
  color: #2d59ff;
  text-align: center;
  font-weight: bold;
  font-style: italic;

  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
  }

  @media (max-width: 480px) {
    gap: 1rem;
  }
`;

const Block = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  flex-basis: calc(25% - 1rem);
  max-width: calc(25% - 1rem);

  @media (max-width: 768px) {
    max-width: 100%;
    flex-basis: 100%;
  }

  @media (max-width: 480px) {
    max-width: 100%;
    flex-basis: 100%;
  }
`;

const ImageWrapper = styled.div`
  width: 100%;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);

  img {
    width: 100%;
    height: auto;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 768px) {
    height: auto;
  }
`;

const TextBlock = styled.div`
  width: 100%;
  min-height: 150px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  text-align: center;
  background: transparent;
  border-radius: 8px;


  p {
    font-size: 0.9rem;
    color: #333;
    line-height: 1.4;
    font-weight: 700; /* Жирный шрифт */
    margin: 0;
    word-break: break-word; /* Разрешаем перенос слов */
    white-space: pre-line; /* Сохраняем переносы из текста */

    @media (max-width: 768px) {
      font-size: 0.85rem;
    }

    @media (max-width: 480px) {
      font-size: 0.8rem;
    }
  }

  @media (max-width: 768px) {
    min-height: 200px;
  }

  @media (max-width: 480px) {
    min-height: 150px;
  }
`;

const FinalText = styled.div`
  text-align: center;
  font-size: 1.2rem;
  font-weight: bold;
  color: #333;
  margin: 2rem 0;

  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
  }
`;

const Button = styled.button`
  display: block;
  width: 100%;
  max-width: 300px;
  margin: 0 auto;
  padding: 12px 20px;
  background-color: #1a2b5c;
  color: white;
  border-radius: 30px;
  font-weight: bold;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background-color: #142147;
  }

  @media (max-width: 768px) {
    max-width: 250px;
    font-size: 1rem;
    padding: 10px 16px;
  }

  @media (max-width: 480px) {
    max-width: 200px;
    font-size: 0.9rem;
    padding: 8px 12px;
  }
`;

export default function ProgramSection() {
  const row1 = [
    {
      image: "group1.png",
      text: "Подходит как для офлайн,\nтак и для распределенных команд.",
      isImage: false
    },
    {
      image: "group2.png",
      text: "Учитесь из любой точки мира\nвместе с командой!",
      isImage: true
    },
    {
      image: "group4.png",
      text: "Для сотрудников разных специализаций\nи поколений.",
      isImage: false
    },
    {
      image: "group3.png",
      text: "Будь вместе!\nБудь с командой!",
      isImage: true
    }
  ];

  const row2 = [
    {
      image: "group1.png",
      text: "Подходит как для офлайн,\nтак и для распределенных команд.",
      isImage: true
    },
    {
      text: "Учитесь из любой точки мира\nвместе с командой!",
      isImage: false
    },
    {
      image: "group4.jpg",
      text: "Для сотрудников разных специализаций\nи поколений.",
      isImage: true
    },
    {
      text: "Будь вместе!\nБудь с командой!",
      isImage: false
    }
  ];

  return (
    <ProgramContainer>
      <Container>
        <Title>Образовательная программа "Путь через перемены"</Title>
        <Subtitle>по технологии #ПобеждаемКомандой</Subtitle>
        <Row>
          {row1.map((block, i) => (
            <Block key={i}>
              {block.isImage ? (
                <ImageWrapper>
                  <img src={block.image} alt={`Блок ${i + 1}`} />
                </ImageWrapper>
              ) : (
                <TextBlock>
                  <p>{block.text}</p>
                </TextBlock>
              )}
            </Block>
          ))}
        </Row>


        <Row>
          {row2.map((block, i) => (
            <Block key={i}>
              {block.isImage ? (
                <ImageWrapper>
                  <img src={block.image} alt={`Блок ${i + 1}`} />
                </ImageWrapper>
              ) : (
                <TextBlock>
                  <p>{block.text}</p>
                </TextBlock>
              )}
            </Block>
          ))}
        </Row>

        <FinalText>Открытая группа стартует 13 октября</FinalText>
        <Button>Оставить заявку</Button>
      </Container>
    </ProgramContainer>
  );
}