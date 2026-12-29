import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './Pages/LoginPage'; 
import VerificationCode from './Pages/VerificationCode';
import MainPage from './Pages/MainPage';
import InfoPage from './Pages/InfoPage';
import Layout from './Pages/Layout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Главная страница со входом */}
        <Route path="/" element={<LoginPage />} />
        
        {/* Страница ввода кода подтверждения */}
        <Route path="/verify" element={<VerificationCode />} />

        {/* Личный кабинет */}
        <Route element={<Layout/>}>
          <Route path="/mainpage" element={<MainPage/>}></Route>

          <Route path="/info" element={<InfoPage/>}></Route>
        </Route>

        <Route path="*" element={<h1>404 — Страница не найдена</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
