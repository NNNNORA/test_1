// src/components/Header.jsx
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background-color: #2d59ff;
  padding: 15px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);

  @media (max-width: 768px) {
    padding: 12px 0;
  }

  @media (max-width: 480px) {
    padding: 10px 0;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 30px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 20px;
  }

  @media (max-width: 480px) {
    gap: 15px;
  }
`;

const Logo = styled.div`
  color: white;
  font-weight: bold;
  font-size: 18px;
  white-space: nowrap;

  @media (max-width: 768px) {
    font-size: 16px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const NavLink = styled.a`
  color: white;
  font-size: 14px;
  &:hover {
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    font-size: 13px;
  }

  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

const DemoButton = styled.button`
  background-color: white;
  color: #2d59ff;
  padding: 8px 20px;
  border-radius: 20px;
  font-weight: bold;
  transition: background 0.3s;

  &:hover {
    background-color: #f0f0f0;
  }

  @media (max-width: 768px) {
    padding: 6px 16px;
    font-size: 13px;
  }

  @media (max-width: 480px) {
    padding: 5px 12px;
    font-size: 12px;
  }
`;

export default function Header() {
  return (
    <HeaderContainer>
      <div className="container" style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <Nav>
          <Logo>#ПобеждаемКомандой</Logo>
          <NavLink>Технология</NavLink>
          <NavLink>Преимущества</NavLink>
          <NavLink>Программа</NavLink>
          <NavLink>Форматы</NavLink>
          <NavLink>Для корпоратов</NavLink>
          <NavLink>Контакты</NavLink>
          <DemoButton>Демо</DemoButton>
        </Nav>
      </div>
    </HeaderContainer>
  );
}