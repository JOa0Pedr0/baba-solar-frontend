import { useState, useEffect } from 'react';
import api from '../services/api';
import Header from '../components/Header';
import RankingTable from '../components/RankingTable';
import DestaquesCard from '../components/DestaquesCard';

const meses = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

export default function RankingPage() {
  const hoje = new Date();

  const [mes, setMes] = useState(hoje.getMonth() + 1);
  const [ano, setAno] = useState(hoje.getFullYear());
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/solar/ranking/geral?mes=${mes}&ano=${ano}`)
      .then(response => setRanking(response.data))
      .catch(error => console.error('Erro ao buscar ranking:', error))
      .finally(() => setLoading(false));
  }, [mes, ano]);

  return (
    <div style={{ background: '#000', minHeight: '100vh', padding: '2rem', fontFamily: 'Arial' }}>
      <Header />

      <div style={styles.seletor}>
        <select value={mes} onChange={(e) => setMes(Number(e.target.value))} style={styles.select}>
          {meses.map((nomeMes, index) => (
            <option key={index} value={index + 1}>{nomeMes}</option>
          ))}
        </select>

        <select value={ano} onChange={(e) => setAno(Number(e.target.value))} style={styles.select}>
          {[2024, 2025, 2026].map((anoOpcao) => (
            <option key={anoOpcao} value={anoOpcao}>{anoOpcao}</option>
          ))}
        </select>
      </div>

      <DestaquesCard mes={mes} ano={ano} />

      {loading ? (
        <p style={{ color: '#888' }}>Carregando ranking...</p>
      ) : (
        <RankingTable ranking={ranking} />
      )}
    </div>
  );
}

const styles = {
  seletor: { display: 'flex', gap: '10px', marginBottom: '1.5rem' },
  select: {
    background: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '8px',
    padding: '8px 12px',
    color: '#fff',
  },
};