import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import './styles/base.css';
import './styles/style.css';

import { Home } from './pages/Home';
import { Header } from './components/Header/Header'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>

        <Route path='/' element={<Home />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
