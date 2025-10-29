import { BrowserRouter } from "react-router-dom";
import { GlobalStyle } from "./styles/global";
import AppProvider from "./hooks";
import { Rotas } from "./routes";

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Rotas />
      </BrowserRouter>
      <GlobalStyle />
    </AppProvider>
  );
}
