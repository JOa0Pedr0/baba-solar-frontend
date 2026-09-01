import { useState, useEffect } from 'react';
import api from '../services/api';
import Header from '../components/Header';

export default function HistoricoPartidasPage() {
  const [partidas, setPartidas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/solar/partidas')
      .then((res) => setPartidas(res.data))
      .finally(() => setLoading(false));
  }, []);

  function resultado(partida) {
    if (partida.houveTimePontua === false) {
      return 'Empate';
    }
    if (partida.timeVencedor) {
      return `Vitória: ${partida.timeVencedor.nome}`;
    }
    return '—';
  }

  return (
    <div style={{ background: '#000', minHeight: '100vh', padding: '2rem', fontFamily: 'Arial' }}>
      <Header />

      <div style={styles.card}>
        <h2 style={styles.titulo}>Histórico de Partidas</h2>

        {loading ? (
          <p style={{ color: '#888' }}>Carregando...</p>
        ) : (
          <div style={styles.lista}>
            {partidas.map((partida) => (
              <div key={partida.id} style={styles.item}>
                <div style={styles.confronto}>
                  {partida.timeCasa?.nome} <span style={styles.vs}>x</span> {partida.timeVisitante?.nome}
                </div>
                <div style={styles.data}>{partida.rodada?.data}</div>
                <div style={styles.resultado}>{resultado(partida)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: { background: '#111', border: '1px solid #333', borderRadius: '12px', padding: '1.25rem' },
  titulo: { color: '#fff', marginBottom: '1rem', fontSize: '16px' },
  lista: { display: 'flex', flexDirection: 'column', gap: '10px' },
  item: {
    background: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '8px',
    padding: '12px',
  },
  confronto: { color: '#fff', fontSize: '15px', fontWeight: 500 },
  vs: { color: '#888', margin: '0 6px' },
  data: { color: '#888', fontSize: '12px', marginTop: '4px' },
  resultado: { color: '#FFD700', fontSize: '13px', marginTop: '4px' },
};