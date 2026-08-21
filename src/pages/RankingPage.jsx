import { useState, useEffect } from 'react';
import api from '../services/api';
import Header from '../components/Header';
import RankingTable from '../components/RankingTable';
import DestaquesCard from '../components/DestaquesCard';

export default function RankingPage() {
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hoje = new Date();
    const mes = hoje.getMonth() + 1;
    const ano = hoje.getFullYear();

    api.get(`/solar/ranking/geral?mes=${mes}&ano=${ano}`)
      .then(response => setRanking(response.data))
      .catch(error => console.error('Erro ao buscar ranking:', error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={{ background: '#000', minHeight: '100vh', padding: '2rem', fontFamily: 'Arial' }}>
      <Header />
      <DestaquesCard />
      {loading ? (
        <p style={{ color: '#888' }}>Carregando ranking...</p>
      ) : (
        <RankingTable ranking={ranking} />
      )}
    </div>
  );
}