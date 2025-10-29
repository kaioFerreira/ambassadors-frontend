import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  * {
    font-weight: 400;
    -webkit-font-smoothing: antialiased; /* Suavização para navegadores WebKit (Chrome, Safari, Edge) */
    -moz-osx-font-smoothing: grayscale; /* Suavização para macOS (Firefox) */
    text-rendering: optimizeLegibility; /* Renderiza fontes com maior qualidade */
  }
  *,
  *::before,
  *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box; /* Inclui padding e border no tamanho total do elemento */
  }

  .scrollbar-none {
    scrollbar-width: none;          /* Firefox */
    -ms-overflow-style: none;       /* IE/Edge */
  }

  .scrollbar-none::-webkit-scrollbar {
    display: none;                  /* Chrome/Safari */
  }

  html {
    font-size: 100%; /* Mantém o padrão de 16px como base */
    scroll-behavior: smooth; /* Suaviza a rolagem da página */
  }

  body, html {
    min-width: auto !important;
    min-height: auto !important ;
  }

  body {
    line-height: 1.5; /* Melhora o espaçamento entre linhas */
    font-family: Omnes, Inter, system-ui, Avenir, Helvetica, Arial, sans-serif, Montserrat; /* Fonte padrão */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
    background-color: rgb(241 245 249 / 0.8); /* Fundo cinza */
    color: #333; /* Cor de texto padrão */
    
  }

  img,
  picture,
  video,
  canvas,
  svg {
    display: block;
    max-width: 100%;
    height: auto;
  }

  input,
  button,
  textarea,
  select {
    font: inherit; /* Herda a fonte padrão do body */
  }

  button {
    cursor: pointer; /* Define o cursor de botão padrão */
    background: none;
    border: none;
    user-select: none; /* Desabilita a seleção de texto */
  }

  a {
    text-decoration: none; /* Remove sublinhado */
    user-select: none; /* Desabilita a seleção de texto */
    color: inherit; /* Herda a cor do texto */
  }

  ul[role='list'],
  ol[role='list'] {
    list-style: none; /* Remove bullets de listas */
  }

  table {
    border-collapse: collapse; /* Remove espaçamento entre células */
    border-spacing: 0;
  }

  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  ul,
  ol,
  figure,
  blockquote {
    margin: 0; /* Remove margens padrão */
    padding: 0;
  }
`;
