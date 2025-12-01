// src/components/StatsSection.tsx
import styled from 'styled-components';

const StatsContainer = styled.section`
  background: #f5f7fa;
  padding: 80px 0;
  text-align: center;
  width: 100%;

  h2 {
    font-size: 2.5rem;
    margin-bottom: 40px;
    color: #333;
  }

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 30px;
  }
`;

const StatCard = styled.div`
  background: white;
  padding: 30px;
  border-radius: 15px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;

  .percent {
    font-size: 4rem;
    font-weight: bold;
    color: #2d59ff;
    opacity: 0.2;
    position: absolute;
    top: 20px;
    left: 20px;
    z-index: 0;
    font-family: 'Segoe UI', sans-serif;
    line-height: 1;
  }

  .content {
    position: relative;
    z-index: 1;
    text-align: left;
    padding-left: 20px;
    width: 100%;
  }

  h3 {
    font-size: 1.1rem;
    margin-bottom: 10px;
    color: #333;
    font-weight: 600;
  }

  p {
    font-size: 0.9rem;
    color: #666;
    line-height: 1.4;
  }
`;

export default function StatsSection() {
  const stats = [
    {
      percent: "84%",
      title: "84% компаний проваливают цифровую трансформацию",
      desc: "Помогаем снизить риск провала изменений за счет работы по технологии \"Побеждаем командой\""
    },
    {
      percent: "№01",
      title: "Управление изменениями - навык №1, которым хотят овладеть руководители",
      desc: "Обучаем инструментам системного управления изменениями в бизнесе"
    },
    {
      percent: "25%",
      title: "до 25% прибыли теряется из-за накопленной усталости от изменений, выгорания и снижения вовлеченности",
      desc: "Проводим диагностику состояния команд, развиваем вовлеченность и навыки здоровой коммуникации"
    }
  ];

  return (
    <StatsContainer>
      <div className="container">

        <div className="stats-grid">
          {stats.map((stat, i) => (
            <StatCard key={i}>
              <div className="percent">{stat.percent}</div>
              <div className="content">
                <h3>{stat.title}</h3>
                <p>{stat.desc}</p>
              </div>
            </StatCard>
          ))}
        </div>
      </div>
    </StatsContainer>
  );
}