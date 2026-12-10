import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './Pages/LoginPage'; 
import VerificationCode from './Pages/VerificationCode';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Главная страница со входом */}
        <Route path="/" element={<LoginPage />} />
        
        {/* Страница ввода кода подтверждения */}
        <Route path="/verify" element={<VerificationCode />} />
        
        <Route path="*" element={<h1>404 — Страница не найдена</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
