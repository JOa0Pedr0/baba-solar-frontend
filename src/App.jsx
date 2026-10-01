import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RankingPage from './pages/RankingPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';
import CadastroAtletaPage from './pages/CadastroAtletaPage';
import RotaProtegida from './components/RotaProtegida';
import CadastroRodadaPage from './pages/CadastroRodadaPage';
import CadastroTimePage from './pages/CadastroTimePage';
import CadastroPartidaPage from './pages/CadastroPartidaPage';
import CadastroEventoPage from './pages/CadastroEventoPage';
import CadastroPresencaPage from './pages/CadastroPresencaPage';
import ListaAtletasPage from './pages/ListaAtletasPage';
import ListaRodadasPage from './pages/ListaRodadasPage';
import ArtilhariaPage from './pages/ArtilhariaPage';
import GarcomPage from './pages/GarcomPage';
import IndisciplinadoPage from './pages/IndisciplinadoPage';
import HistoricoPartidasPage from './pages/HistoricoPartidasPage';
import PerfilAtletaPage from './pages/PerfilAtletaPage';
import ListaTimesPage from './pages/ListaTimesPage';
import ListaPartidasPage from './pages/ListaPartidasPage';
import ListaEventosPage from './pages/ListaEventosPage';
import ListaPresencasPage from './pages/ListaPresencasPage';
import EditarAtletaPage from './pages/EditarAtletaPage';
import EditarRodadaPage from './pages/EditarRodadaPage';
import EditarTimePage from './pages/EditarTimePage';
import EditarPartidaPage from './pages/EditarPartidaPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RankingPage />} />
        <Route path="/artilharia" element={<ArtilhariaPage />} />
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
        <Route
          path="/admin/partidas/novo"
          element={
            <RotaProtegida>
              <CadastroPartidaPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/eventos/novo"
          element={
            <RotaProtegida>
              <CadastroEventoPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/presencas/novo"
          element={
            <RotaProtegida>
              <CadastroPresencaPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/atletas"
          element={
            <RotaProtegida>
              <ListaAtletasPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/rodadas"
          element={
            <RotaProtegida>
              <ListaRodadasPage />
            </RotaProtegida>
          }
        />
        <Route path="/garcom" element=
          {<GarcomPage />

          } />
        <Route path="/indisciplinados"
          element=
          {<IndisciplinadoPage />}
        />
        <Route path="/historico"
          element=
          {<HistoricoPartidasPage />}
        />
        <Route path="/atleta/:id"
          element=
          {<PerfilAtletaPage />}
        />

        <Route
          path="/admin/times"
          element={
            <RotaProtegida>
              <ListaTimesPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/partidas"
          element={
            <RotaProtegida>
              <ListaPartidasPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/eventos"
          element={
            <RotaProtegida>
              <ListaEventosPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/presencas"
          element={
            <RotaProtegida>
              <ListaPresencasPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/atletas/editar/:id"
          element={
            <RotaProtegida>
              <EditarAtletaPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/rodadas/editar/:id"
          element={
            <RotaProtegida>
              <EditarRodadaPage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/times/editar/:id"
          element={
            <RotaProtegida>
              <EditarTimePage />
            </RotaProtegida>
          }
        />
        <Route
          path="/admin/partidas/editar/:id"
          element={
            <RotaProtegida>
              <EditarPartidaPage />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;