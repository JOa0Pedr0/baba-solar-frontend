import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RankingPage from './pages/RankingPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import CadastroAtletaPage from './pages/CadastroAtletaPage';
import RotaProtegida from './components/RotaProtegida';
import CadastroRodadaPage from './pages/CadastroRodadaPage';
import CadastroTimePage from './pages/CadastroTimePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RankingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/admin"
          element={
            <RotaProtegida>
              <AdminPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/rodadas/novo"
          element={
            <RotaProtegida>
              <CadastroRodadaPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/atletas/novo"
          element={
            <RotaProtegida>
              <CadastroAtletaPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/times/novo"
          element={
            <RotaProtegida>
              <CadastroTimePage />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;