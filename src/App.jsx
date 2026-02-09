import CardProduto from "./components/CardProduto"
import GlobalStyle from "./styles/GlobalStyle"
import styled from "styled-components"

// ===== CONTAINER =====

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
`

const Titulo = styled.h1`
  font-size: 36px;
  margin-bottom: 40px;
  color: #1a1a1a;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
`

// ===== APP =====

export default function App() {
  return (
    <>
      <GlobalStyle />

      <Container>
        <Titulo>Loja Tech</Titulo>

        <Grid>
        <CardProduto
  nome="Mouse Gamer"
  preco="150,00"
  imagem="https://m.media-amazon.com/images/I/61LtuGzXeaL._AC_SX679_.jpg"
/>

<CardProduto
  nome="Teclado Mecânico"
  preco="450,00"
  imagem="https://m.media-amazon.com/images/I/71kr3WAj1FL._AC_SX679_.jpg"
/>

<CardProduto
  nome="Headset Gamer"
  preco="320,00"
  imagem="https://m.media-amazon.com/images/I/61CGHv6kmWL._AC_SX679_.jpg"
/>

<CardProduto
  nome="Monitor 24”"
  preco="1.200,00"
  imagem="https://m.media-amazon.com/images/I/71y8K9+X+1L._AC_SX679_.jpg"
/>

        </Grid>
      </Container>
    </>
  )
}
