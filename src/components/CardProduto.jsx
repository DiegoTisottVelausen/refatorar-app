import { useState } from "react"
import styled from "styled-components"

// ===== ESTILOS =====

const Card = styled.div`
  background: white;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(0,0,0,0.1);
  padding: 20px;
  text-align: center;
  transition: 0.3s;
  animation: fadeIn 0.6s ease;
  height: 320px;   // 👈 padroniza altura

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  &:hover {
    transform: translateY(-5px) scale(1.02);
  }

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`

const Imagem = styled.img`
  width: 100%;
  height: 160px;
  object-fit: contain;
  margin-bottom: 15px;
  padding: 10px;
`


const Nome = styled.h2`
  font-size: 18px;
  margin-bottom: 10px;
  color: #1a1a1a;
`

const Preco = styled.p`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 15px;
  color: #333;
`


const Botao = styled.button`
  padding: 10px 16px;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;

  background-color: ${(props) =>
    props.$adicionado ? "#198754" : "#6c757d"};

  &:hover {
    opacity: 0.9;
  }
`

// ===== COMPONENTE =====

export default function CardProduto({
  nome,
  preco,
  imagem
}) {
  const [adicionado, setAdicionado] = useState(false)

  function adicionar() {
    setAdicionado(true)
  }

  return (
    <Card>
  <Imagem src={imagem} alt={nome} />

  <Nome>{nome}</Nome>     {/* 👈 precisa */}
  <Preco>R$ {preco}</Preco> {/* 👈 precisa */}

  <Botao
    $adicionado={adicionado}
    onClick={adicionar}
  >
    {adicionado
      ? "Adicionado ✔"
      : "Adicionar ao carrinho"}
  </Botao>
</Card>

  )
}
