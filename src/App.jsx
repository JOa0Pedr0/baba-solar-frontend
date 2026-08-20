import { useState, useEffect } from 'react';
import api from './services/api';

function App() {
  const [ranking, setRanking] = useState([]);

  useEffect(() => {
    api.get('/solar/ranking/geral?mes=6&ano=2026')
      .then(response => setRanking(response.data))
      .catch(error => console.error('Erro ao buscar ranking:', error));
  }, []);

  return (
    <div>
      <h1>Ranking Geral</h1>
      <ul>
        {ranking.map(atleta => (
          <li key={atleta.id}>
            {atleta.nome} — {atleta.pontuacaoTotal} pts
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;